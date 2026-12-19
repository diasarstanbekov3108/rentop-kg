BEGIN;

ALTER TABLE public.rental_order_documents
  DROP CONSTRAINT IF EXISTS rental_order_documents_kind_allowed;

ALTER TABLE public.rental_order_documents
  ADD CONSTRAINT rental_order_documents_kind_allowed CHECK (
    kind IN (
      'identity', 'identity_front', 'identity_back', 'selfie', 'supporting',
      'issue_video', 'return_video', 'benefit_proof', 'payment_receipt',
      'alternative_security_video', 'alternative_security_address',
      'alternative_security_work', 'alternative_security_study',
      'archa_return_qr'
    )
  );

COMMIT;
