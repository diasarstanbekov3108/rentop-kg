-- A deposit can occasionally be collected after the rental payment was
-- confirmed (for example, when a fallback static QR was issued without it).
-- It remains a separate, auditable payment and must never rewrite the
-- original rental invoice.
ALTER TABLE public.rental_order_payments
  DROP CONSTRAINT IF EXISTS rental_order_payments_purpose_allowed;

ALTER TABLE public.rental_order_payments
  ADD CONSTRAINT rental_order_payments_purpose_allowed
  CHECK (purpose IN ('rental', 'extension', 'reservation', 'balance', 'deposit'));
