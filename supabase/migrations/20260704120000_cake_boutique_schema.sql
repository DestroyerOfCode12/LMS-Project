/*
  Repurpose this project from a Library Management System into
  Malika's Cake Boutique e-commerce site.

  1. Drops the old library tables (books, borrowers, transactions)
  2. Creates categories, products, orders, and order_items
  3. Enables RLS with public read on catalog data and public insert
     on orders/order_items for guest checkout (no customer accounts)
*/

drop table if exists transactions cascade;
drop table if exists borrowers cascade;
drop table if exists books cascade;

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  image_url text,
  created_at timestamptz default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text not null default '',
  image_url text not null,
  gallery_urls text[] not null default '{}',
  base_price numeric(10,2) not null,
  sizes jsonb not null default '[]',
  flavors text[] not null default '{}',
  is_featured boolean not null default false,
  is_available boolean not null default true,
  created_at timestamptz default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  email text not null,
  phone text not null,
  fulfillment_method text not null check (fulfillment_method in ('pickup', 'delivery')),
  delivery_address text,
  fulfillment_date date not null,
  notes text,
  subtotal numeric(10,2) not null,
  total numeric(10,2) not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled')),
  payment_status text not null default 'paid' check (payment_status in ('pending', 'paid', 'refunded')),
  created_at timestamptz default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  product_name text not null,
  size_label text,
  flavor text,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) not null,
  line_total numeric(10,2) not null,
  created_at timestamptz default now()
);

alter table categories enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

create policy "Public can read categories"
  on categories for select
  to anon, authenticated
  using (true);

create policy "Public can read available products"
  on products for select
  to anon, authenticated
  using (is_available = true);

create policy "Public can create orders"
  on orders for insert
  to anon, authenticated
  with check (true);

create policy "Public can read orders by id"
  on orders for select
  to anon, authenticated
  using (true);

create policy "Public can create order items"
  on order_items for insert
  to anon, authenticated
  with check (true);

create policy "Public can read order items"
  on order_items for select
  to anon, authenticated
  using (true);

-- Seed catalog data
insert into categories (name, slug, image_url) values
  ('Custom Cakes', 'custom-cakes', 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg'),
  ('Cupcakes', 'cupcakes', 'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg'),
  ('Cake Pops & Treats', 'treats', 'https://images.pexels.com/photos/2892506/pexels-photo-2892506.jpeg'),
  ('Wedding Cakes', 'wedding-cakes', 'https://images.pexels.com/photos/265801/pexels-photo-265801.jpeg')
on conflict (slug) do nothing;

insert into products (category_id, name, slug, description, image_url, gallery_urls, base_price, sizes, flavors, is_featured, is_available)
values
  (
    (select id from categories where slug = 'custom-cakes'),
    'Rose Garden Celebration Cake',
    'rose-garden-celebration-cake',
    'A romantic buttercream cake hand-piped with cascading roses, perfect for birthdays and anniversaries.',
    'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg',
    array['https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg'],
    55.00,
    '[{"label":"6\"","description":"Serves 8-10","priceModifier":0},{"label":"8\"","description":"Serves 14-16","priceModifier":25},{"label":"10\"","description":"Serves 22-25","priceModifier":50}]'::jsonb,
    array['Vanilla Bean','Chocolate Fudge','Red Velvet','Lemon'],
    true,
    true
  ),
  (
    (select id from categories where slug = 'custom-cakes'),
    'Golden Drip Chocolate Cake',
    'golden-drip-chocolate-cake',
    'Rich chocolate layers with a glossy caramel drip and gold leaf accents.',
    'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
    array['https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg'],
    60.00,
    '[{"label":"6\"","description":"Serves 8-10","priceModifier":0},{"label":"8\"","description":"Serves 14-16","priceModifier":25},{"label":"10\"","description":"Serves 22-25","priceModifier":50}]'::jsonb,
    array['Chocolate Fudge','Salted Caramel','Chocolate Hazelnut'],
    true,
    true
  ),
  (
    (select id from categories where slug = 'custom-cakes'),
    'Ombre Watercolor Cake',
    'ombre-watercolor-cake',
    'A hand-painted watercolor buttercream finish blending soft pastel tones.',
    'https://images.pexels.com/photos/1470168/pexels-photo-1470168.jpeg',
    array['https://images.pexels.com/photos/1470168/pexels-photo-1470168.jpeg'],
    65.00,
    '[{"label":"6\"","description":"Serves 8-10","priceModifier":0},{"label":"8\"","description":"Serves 14-16","priceModifier":25}]'::jsonb,
    array['Vanilla Bean','Strawberry','Lemon'],
    false,
    true
  ),
  (
    (select id from categories where slug = 'custom-cakes'),
    'Rustic Naked Cake',
    'rustic-naked-cake',
    'Lightly frosted layers finished with fresh seasonal fruit and flowers.',
    'https://images.pexels.com/photos/1998636/pexels-photo-1998636.jpeg',
    array['https://images.pexels.com/photos/1998636/pexels-photo-1998636.jpeg'],
    50.00,
    '[{"label":"6\"","description":"Serves 8-10","priceModifier":0},{"label":"8\"","description":"Serves 14-16","priceModifier":20}]'::jsonb,
    array['Vanilla Bean','Carrot','Lemon'],
    false,
    true
  ),
  (
    (select id from categories where slug = 'cupcakes'),
    'Classic Vanilla Cupcakes',
    'classic-vanilla-cupcakes',
    'Fluffy vanilla bean cupcakes topped with swirled buttercream.',
    'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg',
    array['https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg'],
    28.00,
    '[{"label":"Half Dozen","description":"6 cupcakes","priceModifier":0},{"label":"Dozen","description":"12 cupcakes","priceModifier":22}]'::jsonb,
    array['Vanilla Bean','Red Velvet','Chocolate'],
    true,
    true
  ),
  (
    (select id from categories where slug = 'cupcakes'),
    'Salted Caramel Cupcakes',
    'salted-caramel-cupcakes',
    'Brown butter cupcakes filled with salted caramel and topped with a drizzle.',
    'https://images.pexels.com/photos/1998639/pexels-photo-1998639.jpeg',
    array['https://images.pexels.com/photos/1998639/pexels-photo-1998639.jpeg'],
    32.00,
    '[{"label":"Half Dozen","description":"6 cupcakes","priceModifier":0},{"label":"Dozen","description":"12 cupcakes","priceModifier":26}]'::jsonb,
    array['Salted Caramel'],
    false,
    true
  ),
  (
    (select id from categories where slug = 'treats'),
    'Assorted Cake Pops',
    'assorted-cake-pops',
    'Bite-sized cake pops dipped in chocolate and decorated to match any theme.',
    'https://images.pexels.com/photos/2892506/pexels-photo-2892506.jpeg',
    array['https://images.pexels.com/photos/2892506/pexels-photo-2892506.jpeg'],
    24.00,
    '[{"label":"Dozen","description":"12 pops","priceModifier":0},{"label":"2 Dozen","description":"24 pops","priceModifier":22}]'::jsonb,
    array['Chocolate','Vanilla','Red Velvet'],
    false,
    true
  ),
  (
    (select id from categories where slug = 'wedding-cakes'),
    'Elegant Tiered Wedding Cake',
    'elegant-tiered-wedding-cake',
    'A three-tier centerpiece cake finished with delicate sugar florals, fully customizable.',
    'https://images.pexels.com/photos/265801/pexels-photo-265801.jpeg',
    array['https://images.pexels.com/photos/265801/pexels-photo-265801.jpeg'],
    250.00,
    '[{"label":"3-Tier","description":"Serves 40-50","priceModifier":0},{"label":"4-Tier","description":"Serves 70-80","priceModifier":150}]'::jsonb,
    array['Vanilla Bean','Chocolate Fudge','Red Velvet','Lemon'],
    true,
    true
  )
on conflict (slug) do nothing;
