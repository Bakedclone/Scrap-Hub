-- 1. Table for MetalRates
CREATE TABLE MetalRates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    metal_name TEXT NOT NULL,
    rate_per_kg REAL NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

--2. Some Rates
INSERT INTO MetalRates (metal_name, rate_per_kg) VALUES
('Copper', 650.50),
('Aluminum', 180.75),
('Iron', 45.30),
('Brass', 420.00),
('Lead', 150.25),
('Steel', 70.50);


--3. Table for Scrap
CREATE TABLE ScrapTransactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    transaction_date DATE NOT NULL,
    metal_name TEXT NOT NULL,
    weight_kg REAL NOT NULL,
    rate_per_kg REAL NOT NULL,
    total_amount REAL AS (weight_kg * rate_per_kg) STORED,
    transaction_type TEXT CHECK(transaction_type IN ('buy', 'sell')) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

--4. Daily Summary
CREATE TABLE DailySummary (
    date DATE PRIMARY KEY,
    starting_amount REAL NOT NULL,
    total_spent REAL DEFAULT 0.0,
    total_earned REAL DEFAULT 0.0,
    ending_amount REAL AS (starting_amount - total_spent + total_earned) STORED,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

--5. Adding Starting Amount
INSERT INTO DailySummary (date, starting_amount) VALUES (DATE('now'), 10000.00);

--6. Adding ScrapTransaction
INSERT INTO ScrapTransactions (transaction_date, metal_name, weight_kg, rate_per_kg, transaction_type)
VALUES (DATE('now'), 'Copper', 50.0, 650.50, 'buy');

--7. After inserting each transaction, update the DailySummary
UPDATE DailySummary
SET total_spent = total_spent + 32525.00
WHERE date = DATE('now');

--8 End of Day
SELECT * FROM DailySummary WHERE date = DATE('now');