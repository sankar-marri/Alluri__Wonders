-- ============================================================================
-- ALLURI WONDERS - PostgreSQL Production Database Schema
-- Dedicated to Alluri Sitarama Raju (ASR) District Tourism & Commerce Hub
-- ============================================================================

-- Drop existing tables if re-creating
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS employment_applications CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS destinations CASCADE;
DROP TABLE IF EXISTS market_trends CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 1. Users & Roles (Tourists, Farmers, Guides, Delivery, Admins)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'tourist' CHECK (role IN ('tourist', 'farmer', 'guide', 'delivery', 'admin')),
    phone VARCHAR(20),
    village VARCHAR(150),
    mandal VARCHAR(150),
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tourism Destinations
CREATE TABLE destinations (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL,
    tag VARCHAR(100),
    location VARCHAR(255) NOT NULL,
    distance VARCHAR(150) NOT NULL,
    elevation VARCHAR(100),
    best_time VARCHAR(100),
    entry_fee VARCHAR(100),
    timings VARCHAR(150),
    latitude DECIMAL(9, 6) NOT NULL,
    longitude DECIMAL(9, 6) NOT NULL,
    rating DECIMAL(2, 1) DEFAULT 5.0,
    reviews_count INT DEFAULT 0,
    image_url TEXT NOT NULL,
    description TEXT NOT NULL,
    highlights TEXT[],
    how_to_reach TEXT,
    guide_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Local Marketplace Products (Organic Coffee, Turmeric, Honey, Millets, Crafts)
CREATE TABLE products (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    seller_name VARCHAR(200) NOT NULL,
    origin VARCHAR(200),
    price DECIMAL(10, 2) NOT NULL,
    unit VARCHAR(100) NOT NULL,
    rating DECIMAL(2, 1) DEFAULT 5.0,
    reviews_count INT DEFAULT 0,
    badge VARCHAR(100),
    image_url TEXT NOT NULL,
    description TEXT NOT NULL,
    in_stock BOOLEAN DEFAULT TRUE,
    stock_count INT DEFAULT 50,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Orders
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    customer_name VARCHAR(150) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    delivery_address TEXT NOT NULL,
    mandal VARCHAR(100) NOT NULL,
    pin_code VARCHAR(10) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    farmer_fund DECIMAL(10, 2) NOT NULL,
    delivery_fee DECIMAL(10, 2) NOT NULL,
    grand_total DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50) DEFAULT 'upi',
    status VARCHAR(50) DEFAULT 'Confirmed' CHECK (status IN ('Confirmed', 'Packed', 'Dispatched', 'Delivered', 'Cancelled')),
    tracking_step INT DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Order Items
CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INT REFERENCES orders(id) ON DELETE CASCADE,
    product_id VARCHAR(100) REFERENCES products(id) ON DELETE SET NULL,
    product_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10, 2) NOT NULL,
    line_total DECIMAL(10, 2) NOT NULL
);

-- 6. Local Employment & Onboarding Applications
CREATE TABLE employment_applications (
    id SERIAL PRIMARY KEY,
    app_number VARCHAR(50) UNIQUE NOT NULL,
    applicant_name VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    role VARCHAR(50) NOT NULL,
    mandal VARCHAR(100) NOT NULL,
    village VARCHAR(150) NOT NULL,
    notes TEXT,
    status VARCHAR(50) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Contacted', 'Rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Weekly Market Trends (APMC / GCC)
CREATE TABLE market_trends (
    id SERIAL PRIMARY KEY,
    produce_name VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL,
    unit VARCHAR(50) NOT NULL,
    current_price DECIMAL(10, 2) NOT NULL,
    prev_price DECIMAL(10, 2) NOT NULL,
    trend VARCHAR(20) DEFAULT 'stable',
    change_pct VARCHAR(20),
    demand VARCHAR(50),
    source VARCHAR(200),
    notes TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for lightning-fast queries
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_destinations_category ON destinations(category);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_users_email ON users(email);
