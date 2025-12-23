CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE TABLE IF NOT EXISTS entity_type
(
    code varchar(50) PRIMARY KEY,
    description text,
    CONSTRAINT uq_entity_code UNIQUE (code)
);

CREATE TABLE IF NOT EXISTS entity (
    id UUID DEFAULT gen_random_uuid(),
    type VARCHAR(50) NOT NULL,
    code varchar(50) NOT NULL,
    CONSTRAINT pk_entity PRIMARY KEY (id),
    CONSTRAINT uq_code UNIQUE (code),
    CONSTRAINT fk_entity_type
        FOREIGN KEY (type) REFERENCES entity_type(code)

);
CREATE TABLE org_unit (
    id UUID,
    name TEXT,
    parent_unit_id UUID,
    CONSTRAINT pk_org_unit PRIMARY KEY (id),
    CONSTRAINT fk_org_unit_entity
        FOREIGN KEY (id) REFERENCES entity(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_org_unit_parent FOREIGN KEY (parent_unit_id)
        REFERENCES org_unit(id)
);


CREATE TABLE IF NOT EXISTS role (
    id UUID DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    permission_ids UUID[],

    CONSTRAINT pk_role PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS permission (
    id UUID DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    related_module TEXT,

    CONSTRAINT pk_permission PRIMARY KEY (id)
);
CREATE TABLE IF NOT EXISTS "user" (
    id UUID DEFAULT gen_random_uuid(),
    user_name VARCHAR(100) NOT NULL,
    org_unit UUID,
    display_name TEXT,
    email TEXT,
    role UUID,
    password TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,

    CONSTRAINT pk_user PRIMARY KEY (id),
    CONSTRAINT uq_user_username UNIQUE (user_name),
    CONSTRAINT uq_user_email UNIQUE (email),
    CONSTRAINT fk_user_org_unit FOREIGN KEY (org_unit)
        REFERENCES org_unit(id),
    CONSTRAINT fk_user_role FOREIGN KEY (role)
        REFERENCES role(id)
);

CREATE TABLE IF NOT EXISTS criterion (
    id UUID DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL,
    weight NUMERIC,
    description TEXT,
    maturity_level TEXT,
    is_active BOOLEAN DEFAULT TRUE,

    CONSTRAINT pk_criterion PRIMARY KEY (id),
    CONSTRAINT uq_criterion_code UNIQUE (code)
);
CREATE TABLE IF NOT EXISTS capability (
    id UUID DEFAULT gen_random_uuid(),
    criterion_id UUID,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL,
    description TEXT,
    maturity_level TEXT,
    is_active BOOLEAN DEFAULT TRUE,

    CONSTRAINT pk_capability PRIMARY KEY (id),
    CONSTRAINT uq_capability_code UNIQUE (code),
    CONSTRAINT fk_capability_criterion FOREIGN KEY (criterion_id)
        REFERENCES criterion(id)
);

CREATE TABLE IF NOT EXISTS measurement_unit (
    id UUID DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    type TEXT,

    CONSTRAINT pk_measurement_unit PRIMARY KEY (id)
);



CREATE TABLE IF NOT EXISTS kpi (
    id UUID DEFAULT gen_random_uuid(),
    code VARCHAR(100) NOT NULL,
    name VARCHAR(255) NOT NULL,
    description_ar TEXT,
    description_en TEXT,
    frequency NUMERIC,
    preferred_trend NUMERIC,
    collection_method TEXT,
    measurement_unit_id UUID,
    capability_id UUID,
    required_permission UUID,
    formula TEXT NOT NULL,
    validations TEXT,
    created_at DATE DEFAULT CURRENT_DATE,
    valid_to DATE,
    is_active BOOLEAN DEFAULT TRUE,

    CONSTRAINT pk_kpi PRIMARY KEY (id),
    CONSTRAINT uq_kpi_code UNIQUE (code),
    CONSTRAINT fk_kpi_measurement_unit FOREIGN KEY (measurement_unit_id)
        REFERENCES measurement_unit(id),
    CONSTRAINT fk_kpi_capability FOREIGN KEY (capability_id)
        REFERENCES capability(id),
    CONSTRAINT fk_kpi_permission FOREIGN KEY (required_permission)
        REFERENCES permission(id)
);
CREATE TABLE IF NOT EXISTS target (
    id UUID DEFAULT gen_random_uuid(),
    kpi_id UUID,
    target_value NUMERIC,
    tolerance_low NUMERIC,
    tolerance_high NUMERIC,

    CONSTRAINT pk_target PRIMARY KEY (id),
    CONSTRAINT fk_target_kpi FOREIGN KEY (kpi_id)
        REFERENCES kpi(id)
);

CREATE TABLE IF NOT EXISTS data_source (
    id UUID DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    responsible_user UUID,
    type VARCHAR(50),

    CONSTRAINT pk_data_source PRIMARY KEY (id),
    CONSTRAINT fk_data_source_user FOREIGN KEY (responsible_user)
        REFERENCES "user"(id)
);
CREATE TABLE IF NOT EXISTS observation (
    id UUID DEFAULT gen_random_uuid(),
    kpi_id UUID,
    value NUMERIC,
    data_source UUID,
    workflow_id UUID,
    raw_data TEXT,
    entered_by UUID,
    approved_by UUID,
    period_start DATE,
    period_end DATE,
    approved_at DATE,

    CONSTRAINT pk_observation PRIMARY KEY (id),
    CONSTRAINT fk_observation_kpi FOREIGN KEY (kpi_id)
        REFERENCES kpi(id),
    CONSTRAINT fk_observation_data_source FOREIGN KEY (data_source)
        REFERENCES data_source(id),
    CONSTRAINT fk_observation_entered_by FOREIGN KEY (entered_by)
        REFERENCES "user"(id),
    CONSTRAINT fk_observation_approved_by FOREIGN KEY (approved_by)
        REFERENCES "user"(id)
);
CREATE TABLE IF NOT EXISTS evidence (
    id UUID DEFAULT gen_random_uuid(),
    observation_id UUID,
    entity_id UUID,
    title TEXT,
    file_url TEXT,
    hash TEXT,
    uploaded_by UUID,
    uploaded_at DATE DEFAULT CURRENT_DATE,

    CONSTRAINT pk_evidence PRIMARY KEY (id),
    CONSTRAINT fk_evidence_observation FOREIGN KEY (observation_id)
        REFERENCES observation(id),
    CONSTRAINT fk_evidence_entity FOREIGN KEY (entity_id)
        REFERENCES entity(id),
    CONSTRAINT fk_evidence_uploaded_by FOREIGN KEY (uploaded_by)
        REFERENCES "user"(id)
);
CREATE TABLE IF NOT EXISTS workflow (
    id UUID DEFAULT gen_random_uuid(),
    observation_id UUID,
    entity_id UUID,
    description TEXT,
    state TEXT,
    updated_at DATE,

    CONSTRAINT pk_workflow PRIMARY KEY (id),
    CONSTRAINT uq_workflow_observation UNIQUE (observation_id),
    CONSTRAINT fk_workflow_observation FOREIGN KEY (observation_id)
        REFERENCES observation(id),
    CONSTRAINT fk_workflow_entity FOREIGN KEY (entity_id)
        REFERENCES entity(id)
);
CREATE TABLE IF NOT EXISTS workflow_definition (
    id UUID DEFAULT gen_random_uuid(),
    workflow_id UUID,
    old_state TEXT,
    new_state TEXT,
    approved_by UUID,
    updated_at DATE,

    CONSTRAINT pk_workflow_definition PRIMARY KEY (id),
    CONSTRAINT fk_workflow_def_workflow FOREIGN KEY (workflow_id)
        REFERENCES workflow(id),
    CONSTRAINT fk_workflow_def_user FOREIGN KEY (approved_by)
        REFERENCES "user"(id)
);
CREATE TABLE IF NOT EXISTS task (
    id UUID DEFAULT gen_random_uuid(),
    status TEXT,
    assigned_to UUID,
    assigned_by UUID,
    related_module TEXT,
    description TEXT,
    assigned_at DATE,
    deadline DATE,
    priority TEXT,

    CONSTRAINT pk_task PRIMARY KEY (id),
    CONSTRAINT fk_task_assigned_to FOREIGN KEY (assigned_to)
        REFERENCES "user"(id),
    CONSTRAINT fk_task_assigned_by FOREIGN KEY (assigned_by)
        REFERENCES "user"(id)
);
CREATE TABLE IF NOT EXISTS object_permission (
    id UUID DEFAULT gen_random_uuid(),
    object_id UUID NOT NULL,
    object_type VARCHAR(50) NOT NULL,
    permission_id UUID,

    CONSTRAINT pk_object_permission PRIMARY KEY (id),
    CONSTRAINT fk_object_permission_permission FOREIGN KEY (permission_id)
        REFERENCES permission(id)
);
CREATE TABLE IF NOT EXISTS system_output (
    id UUID DEFAULT gen_random_uuid(),
    object_type TEXT,
    description TEXT,
    verification_code TEXT,
    generated_by UUID,
    created_at DATE DEFAULT CURRENT_DATE,

    CONSTRAINT pk_system_output PRIMARY KEY (id),
    CONSTRAINT fk_system_output_user FOREIGN KEY (generated_by)
        REFERENCES "user"(id)
);
CREATE TABLE IF NOT EXISTS kpi_org_unit (
    id UUID DEFAULT gen_random_uuid(),
    kpi_id UUID,
    org_unit_id UUID,

    CONSTRAINT pk_kpi_org_unit PRIMARY KEY (id),
    CONSTRAINT uq_kpi_org_unit UNIQUE (kpi_id, org_unit_id),
    CONSTRAINT fk_kpi_org_unit_kpi FOREIGN KEY (kpi_id)
        REFERENCES kpi(id),
    CONSTRAINT fk_kpi_org_unit_entity FOREIGN KEY (org_unit_id)
        REFERENCES org_unit(id)
);
CREATE SCHEMA IF NOT EXISTS test;
