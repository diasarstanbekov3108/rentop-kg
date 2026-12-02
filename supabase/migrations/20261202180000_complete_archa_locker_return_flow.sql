-- A customer placing a laptop in a locker is not yet a completed return.
-- Keep an explicit deposited state until Rentop retrieves and inspects it.
ALTER TABLE public.rental_orders
  DROP CONSTRAINT IF EXISTS rental_orders_locker_status_allowed;

ALTER TABLE public.rental_orders
  ADD CONSTRAINT rental_orders_locker_status_allowed CHECK (
    locker_status IN (
      'none', 'pending', 'reservation_requested', 'reserved', 'loaded', 'access_sent',
      'delivery_dispatched', 'client_picked_up', 'return_pending', 'return_reserved',
      'return_access_sent', 'return_access_received', 'return_courier_code_sent',
      'return_deposited', 'returned', 'returned_by_courier', 'returned_collected', 'failed'
    )
  );
