-- when the receipt e-mail was sent (empty: not sent yet)
ALTER TABLE orders ADD COLUMN receipt_at TEXT;
