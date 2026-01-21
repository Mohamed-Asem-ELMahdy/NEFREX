BEGIN;

-- ======================================
-- 1. Insert Entities 
-- (We create the base IDs here first)
-- ======================================
INSERT INTO entity (type, code, description)
VALUES
    ('ORG_UNIT', 'FACULTY', 'Main Faculty Unit'),
    ('ORG_UNIT', 'VICE_EDU_STUDENTS', 'Vice Dean Office'),
    ('ORG_UNIT', 'VICE_POSTGRAD_RESEARCH', 'Vice Dean Office'),
    ('ORG_UNIT', 'VICE_COMMUNITY_ENV', 'Vice Dean Office'),
    ('ORG_UNIT', 'IT-01', 'IT Department')
ON CONFLICT (code) DO NOTHING;

-- ======================================
-- 2. Insert Org Units 
-- (We extend the Entities created above)
-- ======================================
-- Root Unit (Faculty)
INSERT INTO org_unit (id, name, parent_unit_id)
SELECT id, 'Faculty', NULL
FROM entity
WHERE code = 'FACULTY'
ON CONFLICT (id) DO NOTHING;

-- Vice Deans (Children of Faculty)
INSERT INTO org_unit (id, name, parent_unit_id)
SELECT e.id, 'Vice Dean for Education and Students', p.id
FROM entity e
JOIN entity p ON p.code = 'FACULTY'
WHERE e.code = 'VICE_EDU_STUDENTS'
ON CONFLICT (id) DO NOTHING;

INSERT INTO org_unit (id, name, parent_unit_id)
SELECT e.id, 'Vice Dean for Postgraduate Studies', p.id
FROM entity e
JOIN entity p ON p.code = 'FACULTY'
WHERE e.code = 'VICE_POSTGRAD_RESEARCH'
ON CONFLICT (id) DO NOTHING;

INSERT INTO org_unit (id, name, parent_unit_id)
SELECT e.id, 'Vice Dean for Community Service', p.id
FROM entity e
JOIN entity p ON p.code = 'FACULTY'
WHERE e.code = 'VICE_COMMUNITY_ENV'
ON CONFLICT (id) DO NOTHING;

-- IT Department (Child of Faculty)
INSERT INTO org_unit (id, name, parent_unit_id)
SELECT e.id, 'Information Technology', p.id
FROM entity e
JOIN entity p ON p.code = 'FACULTY'
WHERE e.code = 'IT-01'
ON CONFLICT (id) DO NOTHING;

-- ======================================
-- 3. Insert Permissions
-- ======================================
INSERT INTO permission (name, related_module)
VALUES
    ('VIEW_KPI', 'KPI'),
    ('EDIT_KPI', 'KPI'),
    ('APPROVE_KPI', 'WORKFLOW');

-- ======================================
-- 4. Insert Roles
-- ======================================
INSERT INTO role (name, permission_ids)
SELECT
    'KPI_MANAGER',
    ARRAY_AGG(id)
FROM permission;

-- ======================================
-- 5. Insert Users
-- ======================================
INSERT INTO "user" (user_name, email, password, role, org_unit)
SELECT
    'admin',
    'admin@example.com',
    'hashed_password',
    r.id,
    org.id
FROM role r
JOIN entity e on e.code = 'IT-01'
JOIN org_unit org ON org.id = e.id
WHERE r.name = 'KPI_MANAGER'
ON CONFLICT (user_name) DO NOTHING;

-- ======================================
-- 6. Insert Criteria
-- ======================================
INSERT INTO criterion (name, code, weight, is_active)
VALUES
    ('Governance', 'CRIT-01', 1.0, TRUE),
    ('Efficiency', 'CRIT-02', 1.0, TRUE)
ON CONFLICT (code) DO NOTHING;

-- ======================================
-- 7. Insert Capabilities
-- ======================================
INSERT INTO capability (criterion_id, name, code, is_active)
SELECT
    id,
    'Transparency',
    'CAP-01',
    TRUE
FROM criterion
WHERE code = 'CRIT-01'
ON CONFLICT (code) DO NOTHING;

-- ======================================
-- 8. Insert Measurement Units
-- ======================================
INSERT INTO measurement_unit (name, type)
VALUES
    ('Percentage', 'RATIO'),
    ('Count', 'ABSOLUTE');

-- ======================================
-- 9. Insert KPIs
-- ======================================
INSERT INTO kpi (
    code,
    name,
    frequency,
    preferred_trend,
    measurement_unit_id,
    formula,
    created_at,
    is_active
)
SELECT
    'KPI-01',
    'Service Availability',
    30,
    1,
    mu.id,
    'uptime / total_time * 100',
    CURRENT_DATE,
    TRUE
FROM measurement_unit mu
WHERE mu.name = 'Percentage'
ON CONFLICT (code) DO NOTHING;

-- ======================================
-- 10. Link KPI to Capability
-- ======================================
INSERT INTO kpi_capability (kpi_id, capability_id)
SELECT
    k.id,
    c.id
FROM kpi k
JOIN capability c ON c.code = 'CAP-01'
WHERE k.code = 'KPI-01'
ON CONFLICT (kpi_id, capability_id) DO NOTHING;

-- ======================================
-- 11. Insert Targets
-- ======================================
INSERT INTO target (
    kpi_id,
    target_value,
    tolerance_low,
    tolerance_high
)
SELECT
    id,
    99,
    95,
    100
FROM kpi
WHERE code = 'KPI-01';

-- ======================================
-- 12. Insert Data Source
-- ======================================
INSERT INTO data_source (name, type, responsible_user)
SELECT
    'Monitoring System',
    'SYSTEM',
    id
FROM "user"
WHERE user_name = 'admin';

-- ======================================
-- 13. Insert Observation (CORRECTED)
-- ======================================
INSERT INTO observation (
    variable_name,
    value,
    data_source,
    entered_by,
    period_start,
    period_end
)
SELECT
    'UPTIME_SCORE',
    97,
    ds.id,
    u.id,
    '2025-01-01',
    '2025-01-31'
FROM data_source ds 
JOIN "user" u ON u.user_name = 'admin'
WHERE ds.name = 'Monitoring System';

-- ======================================
-- 14. Insert Workflow
-- ======================================
INSERT INTO workflow (
    observation_id,
    entity_id,
    description,
    state,
    updated_at
)
SELECT
    o.id,
    e.id,
    'Initial workflow for KPI observation',
    'PENDING',
    CURRENT_DATE
FROM observation o
JOIN entity e ON e.code = 'IT-01'
WHERE o.variable_name = 'UPTIME_SCORE';

-- ======================================
-- 15. Insert Workflow History (Definition)
-- ======================================
INSERT INTO workflow_definition (
    workflow_id,
    old_state,
    new_state,
    approved_by,
    updated_at
)
SELECT
    w.id,
    'PENDING',
    'APPROVED',
    u.id,
    CURRENT_DATE
FROM workflow w
JOIN "user" u ON u.user_name = 'admin';

-- ======================================
-- 16. Insert Evidence
-- ======================================
INSERT INTO evidence (
    observation_id,
    entity_id,
    title,
    file_url,
    hash,
    uploaded_by,
    uploaded_at
)
SELECT
    o.id,
    e.id,
    'Availability Report',
    'https://example.com/report.pdf',
    'dummyhash123',
    u.id,
    CURRENT_DATE
FROM observation o
JOIN entity e ON e.code = 'IT-01'
JOIN "user" u ON u.user_name = 'admin';

-- ======================================
-- 17. Insert Tasks
-- ======================================
INSERT INTO task (
    status,
    assigned_to,
    assigned_by,
    related_module,
    description,
    assigned_at,
    deadline,
    priority
)
SELECT
    'OPEN',
    u.id,
    u.id,
    'KPI',
    'Review KPI observation',
    CURRENT_DATE,
    CURRENT_DATE + INTERVAL '7 days',
    'HIGH'
FROM "user" u
WHERE u.user_name = 'admin';

-- ======================================
-- 18. Insert System Output
-- ======================================
INSERT INTO system_output (
    object_type,
    description,
    verification_code,
    generated_by,
    created_at
)
SELECT
    'KPI_REPORT',
    'Monthly KPI report generated',
    'VER-001',
    id,
    CURRENT_DATE
FROM "user"
WHERE user_name = 'admin';

-- ======================================
-- 19. Link KPI to Org Unit
-- ======================================
INSERT INTO kpi_org_unit (
    kpi_id,
    org_unit_id
)
SELECT
    k.id,
    e.id
FROM kpi k
JOIN entity e ON e.code = 'IT-01'
WHERE k.code = 'KPI-01'
ON CONFLICT (kpi_id, org_unit_id) DO NOTHING;

COMMIT;