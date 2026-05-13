CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS organization_unit (
    id UUID DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    name_ar TEXT,
    parent_unit_id UUID,
    status TEXT DEFAULT 'AC',

    CONSTRAINT pk_organization_unit PRIMARY KEY (id),
    CONSTRAINT fk_org_unit_parent FOREIGN KEY (parent_unit_id)
        REFERENCES organization_unit(id)
);


CREATE TABLE IF NOT EXISTS permission (
    id UUID DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    name_ar TEXT,
    related_module TEXT,

    CONSTRAINT pk_permission PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS "user" (
    id UUID DEFAULT gen_random_uuid(),
    user_name TEXT NOT NULL,
    org_unit UUID,
    email TEXT,
    password TEXT NOT NULL,
    other_permissions UUID[],
    can_write BOOLEAN DEFAULT FALSE,
    status TEXT DEFAULT 'AC',

    CONSTRAINT pk_user PRIMARY KEY (id),
    CONSTRAINT uq_user_username UNIQUE (user_name),
    CONSTRAINT uq_user_email UNIQUE (email),
    CONSTRAINT fk_user_org_unit FOREIGN KEY (org_unit)
        REFERENCES organization_unit(id)
);

CREATE TABLE IF NOT EXISTS criterion (
    id UUID DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    name_ar VARCHAR(255),
    code VARCHAR(100) NOT NULL,
    weight NUMERIC,
    description TEXT,
    description_ar TEXT,
    maturity_level TEXT,
    status TEXT DEFAULT 'AC',

    CONSTRAINT pk_criterion PRIMARY KEY (id),
    CONSTRAINT uq_criterion_code UNIQUE (code)
);

CREATE TABLE IF NOT EXISTS capability (
    id UUID DEFAULT gen_random_uuid(),
    criterion_id UUID,
    name VARCHAR(255) NOT NULL,
    name_ar VARCHAR(255),
    code VARCHAR(100) NOT NULL,
    description TEXT,
    description_ar TEXT,
    maturity_level TEXT,
    status TEXT DEFAULT 'AC',

    CONSTRAINT pk_capability PRIMARY KEY (id),
    CONSTRAINT uq_capability_code UNIQUE (code),
    CONSTRAINT fk_capability_criterion FOREIGN KEY (criterion_id)
        REFERENCES criterion(id)
);

CREATE TABLE IF NOT EXISTS measurement_unit (
    id UUID DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    name_ar TEXT,
    type TEXT,
    type_ar TEXT,
    status TEXT DEFAULT 'AC',

    CONSTRAINT pk_measurement_unit PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS kpi (
    id UUID DEFAULT gen_random_uuid(),
    code VARCHAR(100) NOT NULL,
    name VARCHAR(255) NOT NULL,
    name_ar VARCHAR(255),
    description TEXT,
    description_ar TEXT,
    frequency TEXT,
    preferred_trend NUMERIC,
    measurement_unit_id UUID,
    formula TEXT NOT NULL,
    formula_ar TEXT,
    created_at DATE DEFAULT CURRENT_DATE,
    valid_to DATE,
    status TEXT DEFAULT 'AC',

    CONSTRAINT pk_kpi PRIMARY KEY (id),
    CONSTRAINT uq_kpi_code UNIQUE (code),
    CONSTRAINT fk_kpi_measurement_unit FOREIGN KEY (measurement_unit_id)
        REFERENCES measurement_unit(id)
);

CREATE TABLE IF NOT EXISTS kpi_capability(
    id UUID DEFAULT gen_random_uuid(),
    kpi_id UUID,
    capability_id UUID,

    CONSTRAINT pk_kpi_capability PRIMARY KEY (id),
    CONSTRAINT uq_kpi_capability UNIQUE (kpi_id, capability_id),
    CONSTRAINT fk_kpi_capability_kpi FOREIGN KEY (kpi_id)
        REFERENCES kpi(id),
    CONSTRAINT fk_kpi_capability_capability FOREIGN KEY (capability_id)
        REFERENCES capability(id)
);

CREATE TABLE IF NOT EXISTS kpi_responsible_org_unit (
    id UUID DEFAULT gen_random_uuid(),
    kpi_id UUID,
    org_unit_id UUID,
    CONSTRAINT pk_kpi_org_unit PRIMARY KEY (id),
    CONSTRAINT uq_kpi_org_unit UNIQUE (kpi_id, org_unit_id),
    CONSTRAINT fk_kpi_org_unit_kpi FOREIGN KEY (kpi_id) REFERENCES kpi(id),
    CONSTRAINT fk_kpi_org_unit_org FOREIGN KEY (org_unit_id) REFERENCES organization_unit(id)
);

CREATE TABLE IF NOT EXISTS target (
    id UUID DEFAULT gen_random_uuid(),
    kpi_id UUID,
    target_value NUMERIC,
    tolerance_low NUMERIC,
    tolerance_high NUMERIC,
    status TEXT DEFAULT 'AC',

    CONSTRAINT pk_target PRIMARY KEY (id),
    CONSTRAINT fk_target_kpi FOREIGN KEY (kpi_id)
        REFERENCES kpi(id)
);

CREATE TABLE IF NOT EXISTS academic_term (
    id UUID DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    name_ar TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'AC',

    CONSTRAINT pk_academic_term PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS data_source (
    id UUID DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    name_ar TEXT,
    responsible_user UUID,
    type VARCHAR(50),
    type_ar VARCHAR(50),
    status TEXT DEFAULT 'AC',

    CONSTRAINT pk_data_source PRIMARY KEY (id),
    CONSTRAINT fk_data_source_user FOREIGN KEY (responsible_user)
        REFERENCES "user"(id)
);

CREATE TABLE IF NOT EXISTS observation (
    id UUID DEFAULT gen_random_uuid(),
    value NUMERIC,
    description TEXT,
    description_ar TEXT,
    variable_name TEXT,
    data_source UUID,
    raw_data TEXT,
    entered_by UUID,
    approved_by UUID,
    academic_term_id UUID,
    approved_at TIMESTAMP,
    status TEXT DEFAULT 'AC',

    CONSTRAINT pk_observation PRIMARY KEY (id),
    CONSTRAINT fk_observation_data_source FOREIGN KEY (data_source)
        REFERENCES data_source(id),
    CONSTRAINT fk_observationtered_by FOREIGN KEY (entered_by)
        REFERENCES "user"(id),
    CONSTRAINT fk_observation_approved_by FOREIGN KEY (approved_by)
        REFERENCES "user"(id),
    CONSTRAINT fk_observation_term FOREIGN KEY (academic_term_id)
        REFERENCES academic_term(id)
);

-- ==========================================================================
-- ATTACHMENTS (Abstract Base Pattern)
-- ==========================================================================
-- All attachment tables share a common set of "base" columns:
--   id, file, file_type, display_name, file_size, file_hash,
--   description, description_ar, uploaded_by, uploaded_at, status
--
-- Each concrete type adds its own type-specific columns
-- (e.g., evidence adds observation_id, report_attachment adds report_title).
-- This keeps each table lean with zero nullable type-specific columns.
-- ==========================================================================

CREATE TABLE IF NOT EXISTS evidence (
    -- Base attachment columns
    id UUID DEFAULT gen_random_uuid(),
    file TEXT,
    file_type TEXT DEFAULT 'Other',
    display_name TEXT DEFAULT '',
    file_size BIGINT,
    file_hash TEXT DEFAULT '',
    description TEXT DEFAULT '',
    description_ar TEXT DEFAULT '',
    uploaded_by UUID,
    uploaded_at TIMESTAMP DEFAULT NOW(),
    status TEXT DEFAULT 'AC',

    -- Evidence-specific columns
    observation_id UUID,

    CONSTRAINT pk_evidence PRIMARY KEY (id),
    CONSTRAINT fk_evidence_observation FOREIGN KEY (observation_id)
        REFERENCES observation(id),
    CONSTRAINT fk_evidence_user FOREIGN KEY (uploaded_by)
        REFERENCES "user"(id)
);

CREATE TABLE IF NOT EXISTS report (
    -- Base attachment columns
    id UUID DEFAULT gen_random_uuid(),
    file TEXT,
    file_type TEXT DEFAULT 'Other',
    display_name TEXT DEFAULT '',
    file_size BIGINT,
    file_hash TEXT DEFAULT '',
    description TEXT DEFAULT '',
    description_ar TEXT DEFAULT '',
    uploaded_by UUID,
    uploaded_at TIMESTAMP DEFAULT NOW(),
    status TEXT DEFAULT 'AC',

    -- Report-specific columns
    report_date DATE,

    CONSTRAINT pk_report_attachment PRIMARY KEY (id),
    CONSTRAINT fk_report_attachment_user FOREIGN KEY (uploaded_by)
        REFERENCES "user"(id)
);

CREATE TABLE IF NOT EXISTS task (
    id UUID DEFAULT gen_random_uuid(),
    assigned_to UUID,
    assigned_by UUID,
    related_module TEXT,
    object_id UUID,
    description TEXT,
    description_ar TEXT,
    assigned_at DATE,
    deadline DATE,
    priority TEXT,
    status TEXT DEFAULT 'PE',

    CONSTRAINT pk_task PRIMARY KEY (id),
    CONSTRAINT fk_task_assigned_to FOREIGN KEY (assigned_to)
        REFERENCES "user"(id),
    CONSTRAINT fk_task_assigned_by FOREIGN KEY (assigned_by)
        REFERENCES "user"(id)
);

CREATE TABLE IF NOT EXISTS trace (
    id UUID DEFAULT gen_random_uuid(),
    object_id UUID,
    object_type TEXT,
    content TEXT,
    committed_at TIMESTAMP,
    committed_by UUID,

    CONSTRAINT pk_trace PRIMARY KEY (id),
    CONSTRAINT fk_trace_user FOREIGN KEY (committed_by)
        REFERENCES "user"(id)
)

CREATE TABLE IF NOT EXISTS object_permission (
    id UUID DEFAULT gen_random_uuid(),
    object_id UUID NOT NULL,
    object_type VARCHAR(50) NOT NULL,
    permission_id UUID,
    status TEXT DEFAULT 'AC',

    CONSTRAINT pk_object_permission PRIMARY KEY (id),
    CONSTRAINT fk_object_permission_permission FOREIGN KEY (permission_id)
        REFERENCES permission(id)
);

CREATE TABLE IF NOT EXISTS system_output (
    id UUID DEFAULT gen_random_uuid(),
    object_type TEXT,
    description TEXT,
    description_ar TEXT,
    verification_code TEXT,
    generated_by UUID,
    created_at DATE DEFAULT CURRENT_DATE,

    CONSTRAINT pk_system_output PRIMARY KEY (id),
    CONSTRAINT fk_system_output_user FOREIGN KEY (generated_by)
        REFERENCES "user"(id)
);

CREATE SCHEMA IF NOT EXISTS test;