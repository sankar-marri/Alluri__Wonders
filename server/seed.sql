-- ============================================================================
-- ALLURI WONDERS - Initial Seed Data for PostgreSQL
-- ============================================================================

-- Seed Users
INSERT INTO users (name, email, password_hash, role, phone, mandal, village, is_verified) VALUES
('Ravi Teja', 'tourist@alluriwonders.in', '$2a$10$w09Zk2F39c.g9g5nEw3BfODjXjI16lGjI/17d6s9JmYqO8j.VwW8y', 'tourist', '9848022338', 'Visakhapatnam', 'Madhurawada', TRUE),
('Korra Somanna', 'farmer@alluriwonders.in', '$2a$10$w09Zk2F39c.g9g5nEw3BfODjXjI16lGjI/17d6s9JmYqO8j.VwW8y', 'farmer', '9490184499', 'Dumbriguda', 'Korra Colony', TRUE),
('Pangi Appa Rao', 'guide@alluriwonders.in', '$2a$10$w09Zk2F39c.g9g5nEw3BfODjXjI16lGjI/17d6s9JmYqO8j.VwW8y', 'guide', '8912781122', 'Araku Valley', 'Padmapuram', TRUE),
('ASR Nodal Administrator', 'admin@alluriwonders.in', '$2a$10$w09Zk2F39c.g9g5nEw3BfODjXjI16lGjI/17d6s9JmYqO8j.VwW8y', 'admin', '08935252200', 'Paderu', 'Collectorate Complex', TRUE);

-- Seed Destinations
INSERT INTO destinations (id, name, category, tag, location, distance, elevation, best_time, entry_fee, timings, latitude, longitude, rating, reviews_count, image_url, description, highlights, how_to_reach) VALUES
('araku-valley', 'Araku Valley', 'Valley & Hill Station', 'Famous Hill Station', 'Araku Valley Mandal, ASR District', '115 km from Visakhapatnam', '911 m', 'September to March', 'Free', 'Open 24/7', 18.3273, 82.8775, 4.9, 2340, 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80', 'Renowned worldwide for its organic Arabica coffee plantations, rolling emerald meadows, and vibrant tribal Dhimsa dance traditions.', ARRAY['GI-tagged Araku Coffee plantations', 'Padmapuram Botanical Gardens', 'Tribal Museum', 'Vistadome train journey'], 'Scenic rail link or Ghat road NH-516E'),
('borra-caves', 'Borra Caves', 'Caves & Geology', 'Million-Year Wonder', 'Ananthagiri Mandal, ASR District', '90 km from Visakhapatnam, 29 km from Araku', '705 m', 'October to April', '₹80 (Adults), ₹60 (Children)', '10:00 AM – 5:00 PM', 18.2811, 83.0401, 4.8, 3120, 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80', 'One of the deepest and largest caves in India, dating back over a million years with karst limestone stalactites and stalagmites.', ARRAY['Million-year-old formations', 'Shiva-Parvati shrine', 'Colorful illumination', 'Gosthani River origin'], 'Direct rail link via Borra Guhalu or Araku Ghat road'),
('lambasingi', 'Lambasingi (Kashmir of AP)', 'Hill Station & Cool Climate', 'Sub-Zero Hill Haven', 'Chintapalli Mandal, ASR District', '100 km from Visakhapatnam', '1,000 m', 'November to January', 'Free', 'Open 24/7', 17.8184, 82.4939, 4.9, 2950, 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80', 'Sub-zero morning winter temperatures where dew freezes on pine needles. Home to organic strawberry orchards.', ARRAY['Near 0°C winter mornings', 'Organic strawberry picking', 'Thajangi Reservoir', 'Susan Garden'], 'Accessible via Narsipatnam Ghat road NH-516E');

-- Seed Products
INSERT INTO products (id, name, category, seller_name, origin, price, unit, rating, reviews_count, badge, image_url, description, in_stock, stock_count) VALUES
('prod-1', 'Araku Valley Royal Arabica Roasted Coffee Beans', 'coffee', 'Araku Tribal Farmers Co-operative', 'Araku Valley, 950m Altitude', 480.00, '500g Pouch', 4.9, 380, 'GI Tagged & Organic', 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&q=80', '100% shade-grown Arabica coffee hand-plucked by tribal farmers.', TRUE, 45),
('prod-2', 'Paderu High-Curcumin Organic Hill Turmeric Powder', 'spices', 'Maa Modakondamma Women Self-Help Group', 'Paderu Agency Hills', 135.00, '250g Jar', 4.8, 290, '5.4% Curcumin Certified', 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80', 'Pure heirloom turmeric with exceptionally high curcumin content.', TRUE, 80),
('prod-3', 'Girijan Raw Wild Rock Bee Honey (Unfiltered)', 'honey', 'Eastern Ghats Honey Gatherers Collective', 'Deep Forests of Rampachodavaram', 360.00, '500g Glass Bottle', 5.0, 512, '100% Pure Forest Raw', 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80', 'Harvested sustainably from wild rock cliffs by native Konda Dora hunters.', TRUE, 32);

-- Seed Market Trends
INSERT INTO market_trends (produce_name, category, unit, current_price, prev_price, trend, change_pct, demand, source, notes) VALUES
('Araku Arabica Raw Coffee Beans', 'Coffee & Spices', 'per kg', 420.00, 395.00, 'up', '+6.3%', 'Very High', 'GCC & Araku Farmers Co-operative', 'International export demand surging.'),
('Paderu High-Curcumin Turmeric', 'Spices', 'per kg', 180.00, 190.00, 'down', '-5.2%', 'Stable', 'Paderu APMC Tribal Shandy', 'Fresh post-harvest arrivals stabilizing prices.'),
('Girijan Pure Wild Forest Honey', 'Forest Produce', 'per kg', 550.00, 520.00, 'up', '+5.8%', 'High', 'Girijan Co-operative Corporation (GCC)', 'Raw rock-bee honey in high health demand.');
