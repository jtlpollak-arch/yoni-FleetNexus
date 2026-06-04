-- 1. יצירת 5 ארגונים
INSERT INTO organizations (id, name)
SELECT 
    uuid_generate_v4(), 
    'ארגון ' || i 
FROM generate_series(1, 5) AS i;

-- 2. יצירת 2 מבנים לכל ארגון (סך הכל 10 מבנים)
INSERT INTO buildings (id, org_id, name, address)
SELECT 
    uuid_generate_v4(), 
    o.id, 
    'מטה ' || o.name || '-' || i,
    'כתובת ' || i
FROM organizations o
CROSS JOIN generate_series(1, 2) AS i;

-- 3. יצירת 5 קומות לכל מבנה (סך הכל 50 קומות)
INSERT INTO floors (id, building_id, floor_number, name)
SELECT 
    uuid_generate_v4(),
    b.id,
    i,
    'קומה ' || i
FROM buildings b
CROSS JOIN generate_series(1, 5) AS i; -- כאן שינינו ל-5 קומות

-- 4. יצירת בין 1 ל-20 רובוטים בכל קומה
INSERT INTO entities (id, floor_id, name, type, pos_x, pos_y, current_state)
SELECT 
    uuid_generate_v4(),
    f.id,
    'רובוט-' || f.floor_number || '-' || i,
    'robot',
    random() * 100,
    random() * 100,
    jsonb_build_object(
        'battery', floor(random() * 100),
        'status', (ARRAY['active', 'idle', 'error'])[floor(random() * 3) + 1]
    )
FROM floors f
CROSS JOIN generate_series(1, (floor(random() * 20) + 1)::int) AS i;



-- פתיחת הרשאות קריאה לכל הטבלאות לכל המשתמשים
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable read access for all" ON organizations FOR SELECT TO anon USING (true);

ALTER TABLE buildings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable read access for all" ON buildings FOR SELECT TO anon USING (true);

ALTER TABLE floors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable read access for all" ON floors FOR SELECT TO anon USING (true);

ALTER TABLE entities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable read access for all" ON entities FOR SELECT TO anon USING (true);