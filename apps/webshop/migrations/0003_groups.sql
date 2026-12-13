-- several bouquets to different people: each delivery is its own order, and the orders of one purchase share a group
-- grp: the first order number of the purchase; grp_n: this order's place (1, 2, ...); grp_of: how many orders
ALTER TABLE orders ADD COLUMN grp TEXT;
ALTER TABLE orders ADD COLUMN grp_n INTEGER;
ALTER TABLE orders ADD COLUMN grp_of INTEGER;
CREATE INDEX IF NOT EXISTS orders_grp ON orders (grp);
