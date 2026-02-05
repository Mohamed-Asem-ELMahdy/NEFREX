BEGIN;

-- ======================================
-- 1. Insert Organization Units
-- ======================================
-- Root Unit
INSERT INTO organization_unit (name, parent_unit_id)
VALUES ('Faculty', NULL);

-- Child Units
INSERT INTO organization_unit (name, parent_unit_id)
SELECT 'Information Technology', id
FROM organization_unit
WHERE name = 'Faculty';

INSERT INTO organization_unit (name, parent_unit_id)
SELECT 'Vice Dean Office', id
FROM organization_unit
WHERE name = 'Faculty';

-- ======================================
-- 2. Insert Permissions
-- ======================================
INSERT INTO permission (name, related_module)
VALUES
    ('VIEW_KPI', 'KPI'),
    ('EDIT_KPI', 'KPI');

-- ======================================
-- 3. Insert Users
-- ======================================
INSERT INTO "user" (
    user_name,
    email,
    password,
    org_unit,
    other_permissions,
    can_write
)
SELECT
    'admin',
    'admin@example.com',
    'hashed_password',
    ou.id,
    ARRAY(SELECT id FROM permission WHERE name IN ('VIEW_KPI', 'EDIT_KPI')),
    TRUE
FROM organization_unit ou
WHERE ou.name = 'Information Technology';

-- ======================================
-- 4. Insert Academic Term
-- ======================================
INSERT INTO academic_term (name, start_date, end_date, is_active)
VALUES ('Fall 2025', '2025-09-01', '2026-01-31', TRUE);

-- ======================================
-- 5. Insert Configuration (Crit, Cap, Units)
-- ======================================
INSERT INTO criterion (name, code, weight)
VALUES ('Governance', 'CRIT-01', 1.0);

INSERT INTO capability (criterion_id, name, code, description)
SELECT id, 'Transparency', 'CAP-01', 'Ensuring clear processes'
FROM criterion
WHERE code = 'CRIT-01';

INSERT INTO measurement_unit (name, type)
VALUES ('Percentage', 'RATIO');

-- ======================================
-- 6. Insert KPI
-- ======================================
INSERT INTO kpi (
    code, name, frequency, preferred_trend,
    measurement_unit_id, formula
)
SELECT
    'KPI-01',
    'Service Availability',
    30,
    1,
    mu.id,
    'uptime / total_time * 100'
FROM measurement_unit mu
WHERE mu.name = 'Percentage';

-- ======================================
-- 7. INSERT JOIN TABLE 1: KPI <-> Capability
-- ======================================
INSERT INTO kpi_capability (kpi_id, capability_id)
SELECT k.id, c.id
FROM kpi k
JOIN capability c ON c.code = 'CAP-01'
WHERE k.code = 'KPI-01';

-- ======================================
-- 8. INSERT JOIN TABLE 2: KPI <-> Org Unit
-- ======================================
INSERT INTO kpi_responsible_org_unit (kpi_id, org_unit_id)
SELECT k.id, ou.id
FROM kpi k
JOIN organization_unit ou ON ou.name = 'Information Technology'
WHERE k.code = 'KPI-01';

-- ======================================
-- 9. Insert Targets
-- ======================================
INSERT INTO target (kpi_id, target_value, tolerance_low, tolerance_high)
SELECT id, 99, 95, 100
FROM kpi
WHERE code = 'KPI-01';

-- ======================================
-- 10. Insert Data Source
-- ======================================
INSERT INTO data_source (name, type, responsible_user)
SELECT 'Monitoring System', 'SYSTEM', id
FROM "user"
WHERE user_name = 'admin';

-- ======================================
-- 11. Insert Observation
-- ======================================
INSERT INTO observation (
    variable_name,
    value,
    description,
    data_source,
    entered_by,
    academic_term_id,
    is_active
)
SELECT
    'UPTIME_SCORE',
    97,
    'Server Uptime Score for Fall Semester',
    ds.id,
    u.id,
    term.id,
    TRUE
FROM data_source ds
JOIN "user" u ON u.user_name = 'admin'
CROSS JOIN academic_term term WHERE term.name = 'Fall 2025';

-- ======================================
-- 12. Insert Evidence (Container)
-- ======================================
INSERT INTO evidence (observation_id, title, description, uploaded_at)
SELECT
    o.id,
    'Availability Reports',
    'Collection of logs',
    NOW()
FROM observation o
WHERE o.variable_name = 'UPTIME_SCORE';

-- ======================================
-- 13. Insert Evidence Object (File)
-- ======================================
INSERT INTO evidence_object (
    evidence_id,
    object_type,
    object_url,
    description,
    uploaded_by,
    uploaded_at
)
SELECT
    e.id,
    'PDF',
    'https://example.com/report.pdf',
    'Signed Main Report',
    u.id,
    NOW()
FROM evidence e
JOIN "user" u ON u.user_name = 'admin'
WHERE e.title = 'Availability Reports';

-- ======================================
-- 14. Insert Workflow
-- ======================================
INSERT INTO workflow (
    observation_id,
    description,
    state,
    created_at,
    approved_by
)
SELECT
    o.id,
    'Initial workflow for KPI observation',
    'PENDING',
    NOW(),
    u.id
FROM observation o
JOIN "user" u ON u.user_name = 'admin'
WHERE o.variable_name = 'UPTIME_SCORE';

-- ======================================
-- 15. Insert Tasks
-- ======================================
INSERT INTO task (
    status, assigned_to, assigned_by, related_module,
    description, assigned_at, deadline, priority
)
SELECT
    'OPEN', u.id, u.id, 'KPI',
    'Review Data', CURRENT_DATE, CURRENT_DATE + 7, 'HIGH'
FROM "user" u
WHERE u.user_name = 'admin';

-- ======================================
-- 16. System Output
-- ======================================
INSERT INTO system_output (
    object_type, description, verification_code, generated_by
)
SELECT 'KPI_REPORT', 'Monthly KPI report', 'VER-001', u.id
FROM "user" u
WHERE u.user_name = 'admin';

-- ======================================
-- 17. ROLLBACK (Do not save)
-- ======================================
ROLLBACK;