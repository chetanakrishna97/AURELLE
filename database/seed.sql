
-- AURELLE Seed Data
-- PostgreSQL reference seed script.
-- Run only when intentionally initializing a database.
-- Do not run against the existing working database without reviewing its data.

-- ROLES
INSERT INTO roles (name)
VALUES ('CUSTOMER'), ('ADMIN')
ON CONFLICT (name) DO NOTHING;


-- MAIN CATEGORIES
INSERT INTO categories (name, slug, description, image_url)
VALUES
('New In', 'new-in', 'Latest arrivals for this season.', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop'),
('Clothing', 'clothing', 'All clothing.', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'),
('Workwear', 'workwear', 'Professional office attire.', 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop'),
('Collections', 'collections', 'Curated collections.', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop')
ON CONFLICT (slug) DO NOTHING;


-- CLOTHING SUBCATEGORIES
INSERT INTO categories (name, slug, description, parent_id)
VALUES
('Short Tops', 'short-tops', 'Stylish short tops.', (SELECT id FROM categories WHERE slug = 'clothing')),
('Crop Tops', 'crop-tops', 'Trendy crop tops.', (SELECT id FROM categories WHERE slug = 'clothing')),
('Oversized Tees', 'oversized-tees', 'Comfortable oversized tees.', (SELECT id FROM categories WHERE slug = 'clothing')),
('Jeans', 'jeans', 'Classic denim jeans.', (SELECT id FROM categories WHERE slug = 'clothing')),
('Kurties', 'kurties', 'Elegant kurties.', (SELECT id FROM categories WHERE slug = 'clothing')),
('Dresses', 'dresses', 'Beautiful dresses.', (SELECT id FROM categories WHERE slug = 'clothing')),
('Co-ord Sets', 'co-ord-sets', 'Matching co-ord sets.', (SELECT id FROM categories WHERE slug = 'clothing'))
ON CONFLICT (slug) DO NOTHING;


-- WORKWEAR SUBCATEGORIES
INSERT INTO categories (name, slug, description, parent_id)
VALUES
('Blazers', 'blazers', 'Sharp blazers.', (SELECT id FROM categories WHERE slug = 'workwear')),
('Formal Shirts', 'formal-shirts', 'Crisp formal shirts.', (SELECT id FROM categories WHERE slug = 'workwear')),
('Trousers', 'trousers', 'Tailored trousers.', (SELECT id FROM categories WHERE slug = 'workwear')),
('Office Dresses', 'office-dresses', 'Professional dresses.', (SELECT id FROM categories WHERE slug = 'workwear')),
('Pencil Skirts', 'pencil-skirts', 'Classic pencil skirts.', (SELECT id FROM categories WHERE slug = 'workwear'))
ON CONFLICT (slug) DO NOTHING;


-- COLLECTION-BASED SUBCATEGORIES
INSERT INTO categories (name, slug, description, parent_id)
VALUES
('Casual', 'casual-collection', 'Everyday casual wear.', (SELECT id FROM categories WHERE slug = 'collections')),
('Party', 'party-collection', 'Glamorous party wear.', (SELECT id FROM categories WHERE slug = 'collections')),
('Summer', 'summer-collection', 'Breezy summer wear.', (SELECT id FROM categories WHERE slug = 'collections')),
('Ethnic', 'ethnic-collection', 'Traditional ethnic wear.', (SELECT id FROM categories WHERE slug = 'collections')),
('Best Sellers', 'best-sellers', 'Our most popular items.', (SELECT id FROM categories WHERE slug = 'collections'))
ON CONFLICT (slug) DO NOTHING;


-- COLLECTIONS
INSERT INTO collections (name, slug, description, image_url)
VALUES
('The Everyday Edit', 'everyday-edit', 'Effortless style for your daily life.', 'https://images.unsplash.com/photo-1550614000-4b95d466f914?q=80&w=800&auto=format&fit=crop'),
('Office Icons', 'office-icons', 'Power dressing, redefined.', 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop'),
('Evening Muse', 'evening-muse', 'For nights to remember.', 'https://images.unsplash.com/photo-1566207455823-74e144cb1a3a?q=80&w=800&auto=format&fit=crop'),
('Ethnic Elegance', 'ethnic-elegance', 'Traditional roots, modern expression.', 'https://images.unsplash.com/photo-1610423022564-9fc22a96a4a6?q=80&w=800&auto=format&fit=crop'),
('Weekend Escape', 'weekend-escape', 'Relaxed fits for the weekend.', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'),
('Summer Linen', 'summer-linen', 'Breathe easy in pure linen.', 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop'),
('New Arrivals', 'new-arrivals', 'The latest additions.', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop'),
('Best Sellers', 'best-sellers', 'Our most loved pieces.', 'https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=800&auto=format&fit=crop'),
('Sale Edit', 'sale-edit', 'Curated pieces on sale.', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop')
ON CONFLICT (slug) DO NOTHING;


-- RESET SERIAL SEQUENCES
SELECT setval(
    pg_get_serial_sequence('roles', 'id'),
    COALESCE(MAX(id), 1),
    MAX(id) IS NOT NULL
) FROM roles;

SELECT setval(
    pg_get_serial_sequence('categories', 'id'),
    COALESCE(MAX(id), 1),
    MAX(id) IS NOT NULL
) FROM categories;

SELECT setval(
    pg_get_serial_sequence('collections', 'id'),
    COALESCE(MAX(id), 1),
    MAX(id) IS NOT NULL
) FROM collections;
