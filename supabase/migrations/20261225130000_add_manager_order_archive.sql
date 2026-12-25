ALTER TABLE public.rental_orders
  ADD COLUMN IF NOT EXISTS manager_archived_at timestamptz,
  ADD COLUMN IF NOT EXISTS manager_archived_by text;

CREATE INDEX IF NOT EXISTS rental_orders_manager_archived_at_idx
  ON public.rental_orders (manager_archived_at DESC)
  WHERE manager_archived_at IS NOT NULL;

CREATE OR REPLACE FUNCTION public.rentop_unarchive_on_status_change()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF OLD.manager_archived_at IS NOT NULL AND NEW.status IS DISTINCT FROM OLD.status THEN
    NEW.manager_archived_at := NULL;
    NEW.manager_archived_by := NULL;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS rentop_unarchive_on_status_change ON public.rental_orders;
CREATE TRIGGER rentop_unarchive_on_status_change
  BEFORE UPDATE ON public.rental_orders
  FOR EACH ROW EXECUTE FUNCTION public.rentop_unarchive_on_status_change();
