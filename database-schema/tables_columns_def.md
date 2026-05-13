# Database Schema Documentation

## Tables

[[[_TOC_]]]

## Criterion

Stores the criteria used for evaluation logic.

| Column Name | Data Type | constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | PK | Unique identifier for the criterion. |
| **name** | VARCHAR | Unique | The display name of the criterion. |
| **code** | TEXT | Unique | Criterion code (`CRIT_10`)
| **weight** | FLOAT | `0.0` - `1.0` | **Importance Coefficient.** A normalized value representing the relative importance of this criterion compared to others. <br> **Range:** `0` (lowest) to `1` (highest). |
| **description** | TEXT | Optional | A brief description for a specific criterion. |
| **maturity_level** | TEXT | `ENUM` | Completion Tracking. Indicates the degree to which the current item has been finalized or fulfilled. <br><br> **Allowed Values** `Low`, `Mid`, `High`. |

## Cabability

A collection of KPIs used to measure the level of performance in a specific aspect.

| Column Name | Data Type | constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the capability. |
| **name** | VARCHAR | `Unique` | The display name of the capability. |
| **code** | TEXT | `Unique` | Criterion code (`CAP_01`)
| **criterion_id** | UUID | `FK` | Foreign key referencing the Criterion table. Links this capability to its parent criterion. |
| **description** | TEXT | Optional | A brief description for a specific criterion. |
| **maturity_level** | TEXT | `ENUM` | Completion Tracking. Indicates the degree to which the current item has been finalized or fulfilled. <br><br> **Allowed Values** `Low`, `Mid`, `High`. |

## KPI

Measurable values that demonstrate how effectively the organization is achieving key business objectives.

| Column Name | Data Type | constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the KPI. |
| **name** | VARCHAR | `Unique` | The display name of the KPI. |
| **code** | TEXT | `Unique` | KPI code (`KPI_01`). |
| **description** | TEXT | Optional | A brief description for a specific kpi. |
| **frequency** | TEXT | `ENUM` | Indicates the period in which this kpi is being calculated. <br><br> **Allowed Values** `Annually`, `Monthly`, `Weekly`, `...`. |
| **preferred_trend** | BOOLEAN | `0`, `1` | Indicates the prefered trend for a specific kpi. <br><br> **Allowed values** `0` (Decrement/Lower is better), `1` (Increment/Higher is better). |
| **measurement_unit_id** | UUID | `FK` | Foreign key referencing the `MeasurementUnit` table. Links the KPI with its specific unit. |
| **formula** | TEXT | `LATEX` | The mathematical formula used to calculate the KPI (stored in LaTeX format). |
| **created_at** | DATE | `DEFAULT NOW` | The date when the KPI was added to the system.. |
| **valid_to** | DATE | OPTIONAL | The expiration date of the KPI (if applicable). |

## MeasurementUnit

Defines the standard units used for quantifying KPIs.

| Column Name | Data Type | constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the measurement unit. |
| **name** | VARCHAR | `Unique` | The display name of the measurement unit (e.g., "Percent", "Dollar"). |
| **type** | TEXT | `ENUM` | Type of the measurement unit. <br><br> **Allowed Values** `PERCENTAGE`, `CURRENCY`, `Number`. |

## Target

Defines the target goals and acceptable tolerance boundaries for specific KPIs.

| Column Name | Data Type | constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the measurement unit. |
| **kpi_id** | UUID | `FK` | Foreign key referencing the `KPI` table. Links the KPI with its target and limits. |
| **target_value** | NUMBER | `NUMBER` | The desired or required goal value for the KPI. |
| **tolerence_low** | NUMBER | `NUMBER` | Defines the minimum value that is considered acceptable for the KPI. |
| **tolerence_high** | NUMBER | `NUMBER` | Defines the maximum value that is considered acceptable for the KPI. |

## Academic Term

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the academic term. |
| **name** | TEXT | `NOT NULL` | Name of the academic term like : `Fall 2025`, .. |
| **start_date** | DATE | `NOT NULL` | The official start date of the term. |
| **end_date** | DATE | `NOT NULL` | The Official end of the term. |


## Observation

Stores the actual measured values for a KPI within a specific time period.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the observation. |
| **value** | FLOAT | `NOT NULL` | The actual recorded value/score. |
| **data_source_id** | UUID | `FK` | Links to the **DataSource** (system or manual input) where this data originated. |
| **variable_name** | TEXT | `NOT NULL` | AThe unique variable code (e.g., `NUM_STUDENTS`) used by KPI formulas to find this data. |
| **description** | TEXT | `NOT NULL` | A human-readable description of what this data point represents. |
| **raw_data** | JSON / TEXT | Optional | Stores the raw input or snapshot of data before processing (for audit purposes). |
| **entered_by** | UUID | `FK` | User who initially entered the data. |
| **approved_by** | UUID | `FK` | User who gave final approval. |
| **approved_at** | TIMESTAMP | Optional | Timestamp of when the approval occurred. |
| **academic_term_id** | UUID | `FK` | Links to the Academic Term. |

## Workflow

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the workflow entry. |
| **observation_id** | UUID | `FK` | The observation this workflow is tracking. |
| **entity_id** | UUID | `FK` | Links the entity related to this workflow. |
| **description** | TEXT | Optional | Contextual notes regarding the current workflow status. |
| **state** | VARCHAR | `ENUM` | **Current Status.** <br> **Allowed Values:** `DRAFT`, `PENDING_REVIEW`, `APPROVED`, `REJECTED`. |
| **updated_at** | TIMESTAMP | `DEFAULT NOW()` | The last time the status changed. |

## Attachments (Abstract Base Pattern)

All attachment tables inherit a common set of **base columns**:

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the attachment. |
| **file** | TEXT | `NOT NULL` | The file path or storage URL. |
| **file_type** | TEXT | `DEFAULT 'Other'` | The format of the file (e.g., "PDF", "Image", "Video", "Word", "Excel", "Other"). |
| **display_name** | TEXT | `DEFAULT ''` | User-facing name of the uploaded file. |
| **file_size** | BIGINT | Optional | Size of the file in bytes. |
| **file_hash** | TEXT | `DEFAULT ''` | SHA-256 hash of the file for integrity verification. |
| **description** | TEXT | `DEFAULT ''` | A brief explanation of what this specific file proves. |
| **description_ar** | TEXT | `DEFAULT ''` | Arabic translation of the description. |
| **uploaded_by** | UUID | `FK` | The user who uploaded this file. |
| **uploaded_at** | TIMESTAMP | `DEFAULT NOW()` | The exact date and time the file was uploaded. |
| **status** | TEXT | `DEFAULT 'AC'` | Current status of the attachment (AC, NA, PN). |

Each concrete attachment type adds its own **type-specific columns** on top of these base columns.

---

## Evidence

Supporting documents or files that validate an observation. Extends the base attachment columns.

**Type-specific columns:**

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **observation_id** | UUID | `FK`, Optional | Links this file to a specific **Observation**. Nullable to allow standalone evidence. |

---

## Report

Standalone attachment files associated with reports. Extends the base attachment columns.

**Type-specific columns:**

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **report_date** | DATE | Optional | Date associated with the report. |

---

## organization_unit

Represents the hierarchical structure of the organization (Departments, Branches, etc.).

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the organization unit. |
| **name** | VARCHAR | `UNIQUE` | Name of the unit (e.g., "HR Department"). |
| **parent_unit_id** | UUID | `FK` | Self-referencing key to establish hierarchy (Parent Department). |

## User

System users and authentication details.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the user. |
| **user_name** | VARCHAR | `VARCHAR` | Indicate the user displayed name. |
| **email** | VARCHAR | `UNIQUE` | User's email address. |
| **password** | VARCHAR | `HASH` | Encrypted password hash (never store plain text). |
| **org_unit_id** | UUID | `FK` | The organization unit the user belongs to. |
| **other_permissions** | UUID[] | `FK` | Links some other permissions for the user to access objects. |
| **can_write** | BOOLEAN | `0`, `1` | Indicates if the user has write previleges. |

## Permission

Granular access rights within the system.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the permission. |
| **name** | VARCHAR | `UNIQUE` | System name of the permission (e.g., `KPI_EDIT`). |
| **related_module** | VARCHAR | `ENUM` | The module this permission applies to (e.g., `REPORTING`, `KPI`, `CRITERION`). |

## Object_Permission

A generic mapping table that defines specific permission rules for individual objects (e.g., restricting access to a specific KPI or Criterion).

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the object permission rule. |
| **object_id** | UUID | `FK` | **Polymorphic ID** the object related to this permission rule. |
| **object_type** | TEXT | `ENUM` | **Target Table.** Identifies which table the `object_id` belongs to. (`KPI`, `CRITERION`, `...`). |
| **permission_id** | UUID | `FK` | Foreign key referencing the **Permission** table. Defines the specific access right required for this object. |

## KPIOrgUnit

Junction table assigning KPIs to specific Organizational Units.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the assignment. |
| **kpi_id** | UUID | `FK` | The KPI being assigned. |
| **org_unit_id** | UUID | `FK` | The Organization Unit responsible for this KPI. |

## DataSource

Defines where data comes from (e.g., "Survey", "Manual Excel Upload").

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the source. |
| **name** | VARCHAR | `UNIQUE` | Display name of the data source. |
| **type** | VARCHAR | `ENUM` | **Source Type.** (e.g., `SURVEY`, `MANUAL_INPUT`). |
| **responsible_user_id** | UUID | `FK` | User responsible for maintaining this source. |

## Task

To-do items or assignments generated by the system or users.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the task. |
| **description** | TEXT | `NOT NULL` | Details of the task to be performed. |
| **status** | VARCHAR | `ENUM` | **Task Status.** (`OPEN`, `IN_PROGRESS`, `COMPLETED`). |
| **priority** | VARCHAR | `ENUM` | Priority level (`LOW`, `MEDIUM`, `HIGH`). |
| **assigned_to** | UUID | `FK` | User assigned to complete the task. |
| **assigned_by** | UUID | `FK` | User or System that created the task. |
| **related_module** | VARCHAR | Optional | Context for the task (e.g., `KPI`, `CRITERION`). |
| **deadline** | TIMESTAMP | Optional | Due date for the task. |
| **assigned_at** | TIMESTAMP | `DEFAULT NOW()` | When the task was created. |

## SystemOutput

Logs of reports or exports generated by the system.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the log entry. |
| **object_type** | VARCHAR | `NOT NULL` | The type of output (e.g., `PDF_REPORT`, `CSV_EXPORT`). |
| **description** | TEXT | Optional | Details about the generated file. |
| **verification_code** | VARCHAR | `UNIQUE` | A code to verify the authenticity of the output. |
| **generated_by** | UUID | `FK` | User who triggered the generation. |
| **created_at** | TIMESTAMP | `DEFAULT NOW()` | Timestamp of generation. |

## Trace

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| **id** | UUID | `PK` | Unique identifier for the trace. |
| **object_id** | UUID | `FK` | Links to the parent object record that groups this proof. |
| **object_type** | TEXT | `NOT NULL` | The type of the object (e.g., "Criterion", "KPI", ...). |
| **description** | TEXT | Optional | A brief explanation of what this specific file proves.. |
| **commited_at** | TIMESTAMP | `NOT NULL` | The exact date and time the file was uploaded. |
| **commited_by** | UUID | `FK` | The user who uploaded this specific file. |
| **content** | TEXT | `NOT NULL` | The content of the trace. |

## Some Important notes about the tables

1. By default, a user has read access to all objects related to their specific Organization Unit. We can grant additional access rights using the explicit permissions array.
2. We have two physical join table (many-to-many relationships):
   1. KPI and Organization units: Assigns KPIs to specific faculties or departments..
   2. KPI and Capability: Links KPIs to the strategic capabilities they measure.
3. There are no physical link between kpi and observation they are linked dynammically via the formula.
4. All tables contains status field to determine the object status.
5. The workflow table has been removed and replaced with a unified tracing approach.
6. The `object_id` in the `trace` table is a polymorphic reference to the object that is being traced.
7. **Attachment types** (Evidence, Report Attachment, future types) follow an **Abstract Base Pattern**: they share a common set of base columns (id, file, file_type, display_name, file_size, file_hash, description, description_ar, uploaded_by, uploaded_at, status) and add their own type-specific columns. This avoids sparse nullable columns in a single generic table while keeping each concrete table lean and focused.