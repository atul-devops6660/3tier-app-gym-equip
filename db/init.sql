-- Categories
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE
);

-- Products
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_url VARCHAR(500),
    stock INTEGER DEFAULT 0,
    category_id INTEGER REFERENCES categories(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample Categories
INSERT INTO categories (name, slug) VALUES
('Strength', 'strength'),
('Cardio', 'cardio'),
('Accessories', 'accessories'),
('Yoga & Flexibility', 'yoga'),
('Home Gym', 'home-gym');

-- Sample Products
INSERT INTO products (name, slug, description, price, image_url, stock, category_id) VALUES
('Adjustable Dumbbell Set 40kg', 'adjustable-dumbbell-40kg',
 'Premium adjustable dumbbells with quick-change system. Perfect for home workouts. Range: 5–40 kg.',
 189.99, 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600', 25, 1),

('Olympic Barbell 20kg', 'olympic-barbell-20kg',
 'Competition-grade Olympic barbell. 20kg, 220cm length, knurled grip. Rated up to 700kg.',
 149.99, 'https://images.unsplash.com/photo-1534438327276-8c4e4d1a0b0b?w=600', 40, 1),

('Weight Bench Adjustable', 'weight-bench-adjustable',
 'Multi-position adjustable weight bench. Flat, incline and decline positions. Heavy-duty steel frame.',
 129.99, 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600', 18, 1),

('Treadmill Pro X5', 'treadmill-pro-x5',
 'Motorized treadmill with 3.5HP motor, 18km/h max speed, 15 incline levels and large LED display.',
 899.00, 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600', 8, 2),

('Spin Bike Magnetic', 'spin-bike-magnetic',
 'Quiet magnetic resistance spin bike. 8 resistance levels, LCD monitor, comfortable saddle.',
 349.00, 'https://images.unsplash.com/photo-1599058945522-28d584b6f14f?w=600', 15, 2),

('Rowing Machine Water', 'rowing-machine-water',
 'Full-body water resistance rower. Smooth and realistic rowing feel. Foldable design.',
 599.00, 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=600', 10, 2),

('Resistance Bands Set', 'resistance-bands-set',
 '5-piece resistance band set (light to extra heavy). Includes door anchor and handles.',
 29.99, 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600', 100, 3),

('Yoga Mat Premium 6mm', 'yoga-mat-premium',
 'Extra thick 6mm non-slip yoga mat. Eco-friendly TPE material. Includes carrying strap.',
 34.99, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600', 60, 4),

('Kettlebell 16kg', 'kettlebell-16kg',
 'Cast iron kettlebell with powder coating. Perfect for swings, cleans and presses.',
 44.99, 'https://images.unsplash.com/photo-1517963879433-6ad2b056d944?w=600', 35, 1),

('Power Rack Home', 'power-rack-home',
 'Heavy-duty power rack for home gym. Includes pull-up bar, safety bars and J-hooks.',
 449.00, 'https://images.unsplash.com/photo-1534438327276-8c4e4d1a0b0b?w=600', 6, 5);
