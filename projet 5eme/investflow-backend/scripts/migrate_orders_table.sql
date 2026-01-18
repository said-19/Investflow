USE investflow;
ALTER TABLE orders ADD COLUMN symbol VARCHAR(16) NOT NULL AFTER asset_id;