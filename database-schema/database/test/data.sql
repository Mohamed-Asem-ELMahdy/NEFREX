BEGIN;

-- ======================================
-- 1. Organization Units (Faculty of Engineering)
-- ======================================
-- Root: Faculty of Engineering
INSERT INTO organization_unit (name_en, name_ar, parent_unit_id)
VALUES ('Faculty of Engineering', 'كلية الهندسة', NULL);

-- Sub-units
DO $$
DECLARE
    root_id UUID;
BEGIN
    SELECT id INTO root_id FROM organization_unit WHERE name_en = 'Faculty of Engineering';

    INSERT INTO organization_unit (name_en, name_ar, parent_unit_id) VALUES
    ('Quality Assurance Unit', 'وحدة ضمان الجودة', root_id),
    ('Information Technology Unit', 'وحدة تكنولوجيا المعلومات', root_id),
    ('Graduate Studies & Research', 'وكالة الكلية للدراسات العليا والبحوث', root_id),
    ('Education & Student Affairs', 'وكالة الكلية لشئون التعليم والطلاب', root_id),
    ('Community Service Sector', 'قطاع خدمة المجتمع وتنمية البيئة', root_id),
    ('Civil Engineering Dept', 'قسم الهندسة المدنية', root_id),
    ('Electrical Engineering Dept', 'قسم الهندسة الكهربائية', root_id),
    ('Architecture Engineering Dept', 'قسم الهندسة المعمارية', root_id),
    ('Computer & Systems Dept', 'قسم هندسة الحاسبات والنظم', root_id);
END $$;

-- ======================================
-- 2. Users & Permissions
-- ======================================
-- Permissions
INSERT INTO permission (name_en, name_ar, related_module) VALUES
('View KPI', 'عرض المؤشرات', 'KPI'),
('Enter Data', 'إدخال البيانات', 'OBSERVATION'),
('Approve Data', 'اعتماد البيانات', 'WORKFLOW');

-- Dean User
INSERT INTO "user" (user_name, email, password, org_unit, can_write, status)
SELECT 'dean_eng', 'dean@eng.edu.eg', 'hashed_pass_123', id, TRUE, 'active'
FROM organization_unit WHERE name_en = 'Faculty of Engineering';

-- Quality Manager
INSERT INTO "user" (user_name, email, password, org_unit, can_write, status)
SELECT 'quality_manager', 'qa@eng.edu.eg', 'hashed_pass_123', id, TRUE, 'active'
FROM organization_unit WHERE name_en = 'Quality Assurance Unit';

-- IT Manager (Data Entry for E-Services)
INSERT INTO "user" (user_name, email, password, org_unit, can_write, status)
SELECT 'it_manager', 'it@eng.edu.eg', 'hashed_pass_123', id, TRUE, 'active'
FROM organization_unit WHERE name_en = 'Information Technology Unit';

-- ======================================
-- 3. Measurement Units & Terms
-- ======================================
INSERT INTO measurement_unit (name_en, name_ar, type_en, type_ar) VALUES
('Percentage', 'نسبة مئوية %', 'Ratio', 'نسبة'),
('Number', 'عدد', 'Count', 'عدد صحيح'),
('Ratio', 'معدل', 'Ratio', 'معدل');

INSERT INTO academic_term (name_en, name_ar, start_date, end_date, status) VALUES
('Fall 2025', 'خريف ٢٠٢٥', '2025-09-01', '2026-01-31', 'inactive'),
('Spring 2026', 'ربيع ٢٠٢٦', '2026-02-01', '2026-06-30', 'active');

-- ======================================
-- 4. Criteria & Capabilities
-- ======================================
-- Criterion 1: Egypt Vision 2030
INSERT INTO criterion (name_en, name_ar, code, weight) VALUES
('Egypt Vision 2030', 'رؤية مصر 2030', 'CRIT-EGY30', 0.30);

-- Capability: International Ranking
INSERT INTO capability (criterion_id, name_en, name_ar, code)
SELECT id, 'International Ranking', 'التصنيف الدولي', 'CAP-RANKING'
FROM criterion WHERE code = 'CRIT-EGY30';

-- Criterion 2: Smart Government
INSERT INTO criterion (name_en, name_ar, code, weight) VALUES
('Smart Government', 'الحكومة الذكية', 'CRIT-SMART', 0.20);

-- Capability: Digital Transformation
INSERT INTO capability (criterion_id, name_en, name_ar, code)
SELECT id, 'Digital Transformation', 'التحول الرقمي', 'CAP-DIGITAL'
FROM criterion WHERE code = 'CRIT-SMART';

-- Criterion 3: Scientific Research
INSERT INTO criterion (name_en, name_ar, code, weight) VALUES
('Scientific Research', 'البحث العلمي', 'CRIT-RESEARCH', 0.25);

-- Capability: Publishing
INSERT INTO capability (criterion_id, name_en, name_ar, code)
SELECT id, 'International Publishing', 'النشر الدولي', 'CAP-PUB'
FROM criterion WHERE code = 'CRIT-RESEARCH';

-- ======================================
-- 5. KPIs (With Formulas)
-- ======================================

-- KPI 1: QS Ranking Presence
-- Formula: (@listed_programs / @total_programs) * 100
INSERT INTO kpi (
    code, name_en, name_ar, frequency, preferred_trend, measurement_unit_id,
    formula_en, formula_ar, status
)
SELECT
    'KPI-VIS-01',
    'Percentage of programs listed in QS Ranking',
    'نسبة البرامج المدرجة في تصنيف QS',
    12, 1, mu.id,
    '(@listed_programs / @total_programs) * 100',
    '(@listed_programs / @total_programs) * 100',
    'active'
FROM measurement_unit mu WHERE mu.name_en = 'Percentage';

-- KPI 2: E-Services Percentage
-- Formula: (@electronic_services / @total_services) * 100
INSERT INTO kpi (
    code, name_en, name_ar, frequency, preferred_trend, measurement_unit_id,
    formula_en, formula_ar, status
)
SELECT
    'KPI-SMART-01',
    'Percentage of services provided electronically',
    'نسبة الخدمات المقدمة الكترونياً',
    12, 1, mu.id,
    '(@electronic_services / @total_services) * 100',
    '(@electronic_services / @total_services) * 100',
    'active'
FROM measurement_unit mu WHERE mu.name_en = 'Percentage';

-- KPI 3: Research Output per Faculty Member
-- Formula: @published_papers / @faculty_count
INSERT INTO kpi (
    code, name_en, name_ar, frequency, preferred_trend, measurement_unit_id,
    formula_en, formula_ar, status
)
SELECT
    'KPI-RES-01',
    'Research papers per faculty member',
    'معدل النشر العلمي لكل عضو هيئة تدريس',
    12, 1, mu.id,
    '@published_papers / @faculty_count',
    '@published_papers / @faculty_count',
    'active'
FROM measurement_unit mu WHERE mu.name_en = 'Ratio';

-- ======================================
-- 6. Link KPIs to Capabilities
-- ======================================
INSERT INTO kpi_capability (kpi_id, capability_id)
SELECT k.id, c.id FROM kpi k, capability c WHERE k.code = 'KPI-VIS-01' AND c.code = 'CAP-RANKING';

INSERT INTO kpi_capability (kpi_id, capability_id)
SELECT k.id, c.id FROM kpi k, capability c WHERE k.code = 'KPI-SMART-01' AND c.code = 'CAP-DIGITAL';

INSERT INTO kpi_capability (kpi_id, capability_id)
SELECT k.id, c.id FROM kpi k, capability c WHERE k.code = 'KPI-RES-01' AND c.code = 'CAP-PUB';

-- ======================================
-- 7. Targets
-- ======================================
INSERT INTO target (kpi_id, target_value, tolerance_low, tolerance_high)
SELECT id, 40, 35, 45 FROM kpi WHERE code = 'KPI-VIS-01'; -- Target 40%

INSERT INTO target (kpi_id, target_value, tolerance_low, tolerance_high)
SELECT id, 85, 80, 90 FROM kpi WHERE code = 'KPI-SMART-01'; -- Target 85%

INSERT INTO target (kpi_id, target_value, tolerance_low, tolerance_high)
SELECT id, 2.5, 2.0, 3.0 FROM kpi WHERE code = 'KPI-RES-01'; -- Target 2.5 papers per prof

-- ======================================
-- 8. Data Sources
-- ======================================
INSERT INTO data_source (name_en, name_ar, type_en, responsible_user)
SELECT 'Engineering IT Logs', 'سجلات تكنولوجيا المعلومات', 'System Logs', id
FROM "user" WHERE user_name = 'it_manager';

INSERT INTO data_source (name_en, name_ar, type_en, responsible_user)
SELECT 'Research Database', 'قاعدة بيانات الأبحاث', 'Database', id
FROM "user" WHERE user_name = 'quality_manager';

-- ======================================
-- 9. RAW OBSERVATIONS (The Variables)
-- ======================================

-- >>> DATA FOR KPI 2 (E-Services) <<<
-- Formula: (@electronic_services / @total_services) * 100
-- Goal: 80% (80 / 100)

-- Variable: electronic_services
INSERT INTO observation (
    variable_name, value, description_en, description_ar,
    data_source, entered_by, academic_term_id, approved_at
)
SELECT
    'electronic_services',
    80,
    'Online Student Services', 'الخدمات الطلابية المتاحة أونلاين',
    ds.id, u.id, term.id, NOW()
FROM data_source ds, "user" u, academic_term term
WHERE ds.name_en = 'Engineering IT Logs' AND u.user_name = 'it_manager' AND term.name_en = 'Spring 2026';

-- Variable: total_services
INSERT INTO observation (
    variable_name, value, description_en, description_ar,
    data_source, entered_by, academic_term_id, approved_at
)
SELECT
    'total_services',
    100,
    'Total Services Offered', 'إجمالي الخدمات المقدمة',
    ds.id, u.id, term.id, NOW()
FROM data_source ds, "user" u, academic_term term
WHERE ds.name_en = 'Engineering IT Logs' AND u.user_name = 'it_manager' AND term.name_en = 'Spring 2026';


-- >>> DATA FOR KPI 3 (Research) <<<
-- Formula: @published_papers / @faculty_count
-- Goal: 2.0 (400 papers / 200 profs)

-- Variable: published_papers
INSERT INTO observation (
    variable_name, value, description_en, description_ar,
    data_source, entered_by, academic_term_id, approved_at
)
SELECT
    'published_papers',
    400,
    'Scopus Indexed Papers', 'أبحاث مفهرسة في سكوبس',
    ds.id, u.id, term.id, NOW()
FROM data_source ds, "user" u, academic_term term
WHERE ds.name_en = 'Research Database' AND u.user_name = 'quality_manager' AND term.name_en = 'Spring 2026';

-- Variable: faculty_count
INSERT INTO observation (
    variable_name, value, description_en, description_ar,
    data_source, entered_by, academic_term_id, approved_at
)
SELECT
    'faculty_count',
    200,
    'Total Professors', 'إجمالي عدد أعضاء هيئة التدريس',
    ds.id, u.id, term.id, NOW()
FROM data_source ds, "user" u, academic_term term
WHERE ds.name_en = 'Research Database' AND u.user_name = 'quality_manager' AND term.name_en = 'Spring 2026';

ROLLBACK ;