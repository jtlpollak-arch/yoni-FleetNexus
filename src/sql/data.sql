-- 1. יצירת ארגון
INSERT INTO organizations (id, name) VALUES ('00000000-0000-0000-0000-000000000001', 'החברה של יהונתן');

-- 2. יצירת מבנה
INSERT INTO buildings (id, org_id, name, address) VALUES ('11111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000001', 'מטה פתח תקווה', 'רחוב העצמאות 1');

-- 3. יצירת קומה
INSERT INTO floors (id, building_id, floor_number, name) VALUES ('22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 1, 'קומה ראשונה');

-- 4. יצירת רובוט בקומה הזו
INSERT INTO entities (id, floor_id, name, type, pos_x, pos_y, current_state) 
VALUES (uuid_generate_v4(), '22222222-2222-2222-2222-222222222222', 'רובוט א', 'robot', 50, 50, '{"battery": 85, "status": "active"}');