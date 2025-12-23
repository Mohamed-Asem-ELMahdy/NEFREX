BEGIN;
-- ======================================
-- insert some data into entity types
-- ======================================
INSERT INTO entity_type (code, description)
VALUES
    ('ORG_UNIT', 'Organizational Unit')
ON CONFLICT DO NOTHING;

-- ======================================
-- insert some data into entity
-- ======================================
INSERT INTO entity (type, code)
VALUES
    ('ORG_UNIT', 'FACULTY'),
    ('ORG_UNIT', 'VICE_EDU_STUDENTS'),
    ('ORG_UNIT', 'VICE_POSTGRAD_RESEARCH'),
    ('ORG_UNIT', 'VICE_COMMUNITY_ENV'),
    ('ORG_UNIT', 'KPI_DATA_SOURCE_POSTGRAD');
-- ======================================
-- insert org_unit details
-- ======================================
INSERT INTO org_unit (id, name, parent_unit_id)
SELECT id, 'Faculty', NULL
FROM entity
WHERE code = 'FACULTY';
-- ======================================
-- Vice Dean for Education and Students Affairs
-- ======================================
INSERT INTO org_unit (id, name, parent_unit_id)
SELECT
    e.id,
    'Vice Dean for Education and Students Affairs',
    p.id
FROM entity e
JOIN entity p ON p.code = 'FACULTY'
WHERE e.code = 'VICE_EDU_STUDENTS';

-- ======================================
-- Vice Dean for Postgraduate Studies and Research
-- ======================================
INSERT INTO org_unit (id, name, parent_unit_id)
SELECT
    e.id,
    'Vice Dean for Postgraduate Studies and Research',
    p.id
FROM entity e
JOIN entity p ON p.code = 'FACULTY'
WHERE e.code = 'VICE_POSTGRAD_RESEARCH';

-- ======================================
-- Vice Dean for Community Service and Environmental Development
-- ======================================
INSERT INTO org_unit (id, name, parent_unit_id)
SELECT
    e.id,
    'Vice Dean for Community Service and Environmental Development',
    p.id
FROM entity e
JOIN entity p ON p.code = 'FACULTY'
WHERE e.code = 'VICE_COMMUNITY_ENV';



-- ======================================
-- insert some data into permission
-- ======================================
INSERT INTO permission (name, related_module)
VALUES
    ('VIEW_KPI', 'KPI'),
    ('EDIT_KPI', 'KPI'),
    ('APPROVE_KPI', 'WORKFLOW');

-- ======================================
-- insert some data into role
-- ======================================
INSERT INTO role (name, permission_ids)
SELECT
    'KPI_MANAGER',
    ARRAY_AGG(id)
FROM permission;

-- ======================================
-- insert some data into user
-- ======================================
INSERT INTO "user" (user_name, display_name, email, password, role, org_unit)
SELECT
    'admin',
    'System Admin',
    'admin@example.com',
    'hashed_password',
    r.id,
    org.id
FROM role r
JOIN entity e on e.code = 'IT-01'
JOIN org_unit org ON org.id = e.id
WHERE r.name = 'KPI_MANAGER';

-- ======================================
-- insert some data into criterion
-- ======================================
INSERT INTO criterion (name, code, weight, is_active)
VALUES
    ('Governance', 'CRIT-01', 1.0, TRUE),
    ('Efficiency', 'CRIT-02', 1.0, TRUE);

-- ======================================
-- insert some data into capability
-- ======================================
INSERT INTO capability (criterion_id, name, code, is_active)
SELECT
    id,
    'Transparency',
    'CAP-01',
    TRUE
FROM criterion
WHERE code = 'CRIT-01';

-- ======================================
-- insert some data into measurement_unit
-- ======================================
INSERT INTO measurement_unit (name, type)
VALUES
    ('Percentage', 'RATIO'),
    ('Count', 'ABSOLUTE');

-- ======================================
-- insert some data into kpi
-- ======================================
INSERT INTO kpi (
    code,
    name,
    frequency,
    preferred_trend,
    measurement_unit_id,
    capability_id,
    formula,
    validations,
    created_at,
    is_active
)
SELECT
    'KPI-01',
    'Service Availability',
    30,
    1,
    mu.id,
    c.id,
    'uptime / total_time * 100',   -- ✅ formula added
    'value >= 0 AND value <= 100', -- optional but good
    CURRENT_DATE,
    TRUE
FROM measurement_unit mu
JOIN capability c ON c.code = 'CAP-01'
WHERE mu.name = 'Percentage';

-- ======================================
-- insert some data into target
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
-- insert some data into data_source
-- ======================================
INSERT INTO data_source (name, type, responsible_user)
SELECT
    'Monitoring System',
    'SYSTEM',
    id
FROM "user"
WHERE user_name = 'admin';

-- ======================================
-- insert some data into observation
-- ======================================
INSERT INTO observation (
    kpi_id,
    value,
    data_source,
    entered_by,
    period_start,
    period_end
)
SELECT
    k.id,
    97,
    ds.id,
    u.id,
    '2025-01-01',
    '2025-01-31'
FROM kpi k
JOIN data_source ds ON ds.name = 'Monitoring System'
JOIN "user" u ON u.user_name = 'admin'
WHERE k.code = 'KPI-01';

-- ======================================
-- insert some data into workflow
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
JOIN entity e ON e.code = 'IT-01';

-- ======================================
-- insert some data into workflow_definition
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
-- insert some data into evidence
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
-- insert some data into task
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
-- insert some data into system_output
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
-- insert some data into kpi_org_unit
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
WHERE k.code = 'KPI-01';

ROLLBACK ;
