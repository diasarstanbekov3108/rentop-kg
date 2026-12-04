-- Продажа/выкуп — отдельная сущность. Она не должна смешиваться с историей
-- завершённых аренд, но исходная заявка остаётся связанной для аудита.
ALTER TABLE public.rental_orders
  ADD COLUMN IF NOT EXISTS closing_reason text NOT NULL DEFAULT 'rental_return';

ALTER TABLE public.rental_orders
  DROP CONSTRAINT IF EXISTS rental_orders_closing_reason_allowed;

ALTER TABLE public.rental_orders
  ADD CONSTRAINT rental_orders_closing_reason_allowed
  CHECK (closing_reason IN ('rental_return', 'buyout', 'cancelled', 'incident'));

DO $$
DECLARE
  laptop_id_type text;
BEGIN
  SELECT format_type(a.atttypid, a.atttypmod)
    INTO laptop_id_type
  FROM pg_attribute a
  JOIN pg_class c ON c.oid = a.attrelid
  JOIN pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = 'public' AND c.relname = 'laptops'
    AND a.attname = 'id' AND a.attnum > 0 AND NOT a.attisdropped;

  IF laptop_id_type IS NULL THEN
    RAISE EXCEPTION 'Не найден тип public.laptops.id. Создание журнала продаж остановлено.';
  END IF;

  IF to_regclass('public.laptop_sales') IS NULL THEN
    EXECUTE format($sql$
      CREATE TABLE public.laptop_sales (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        order_id uuid NOT NULL REFERENCES public.rental_orders (id) ON DELETE RESTRICT,
        laptop_id %s NOT NULL REFERENCES public.laptops (id) ON DELETE RESTRICT,
        laptop_title text NOT NULL,
        customer_name text NOT NULL,
        customer_phone text,
        sale_amount numeric(12, 2) NOT NULL CHECK (sale_amount > 0),
        payment_reference text NOT NULL,
        note text,
        sold_at timestamptz NOT NULL DEFAULT now(),
        manager_phone text,
        created_at timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT laptop_sales_one_per_order UNIQUE (order_id)
      )
    $sql$, laptop_id_type);
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS laptop_sales_sold_at_idx
  ON public.laptop_sales (sold_at DESC);

CREATE INDEX IF NOT EXISTS laptop_sales_laptop_id_idx
  ON public.laptop_sales (laptop_id);

COMMENT ON TABLE public.laptop_sales IS
  'Отдельный журнал проданных/выкупленных устройств. Аренда-источник сохраняется только для аудита.';
