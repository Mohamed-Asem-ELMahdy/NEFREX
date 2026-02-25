# Frontend Integration Guide — NEFREX Backend API

> **📚 Complete guide for frontend developers integrating with the NEFREX backend**

[[_TOC_]]

---


- **Base URL**: `http://localhost:8000` (development)

---

## Base URL & API Structure

All API endpoints are prefixed with `/api/v1/`.

| Module              | Base URL                  |
| ------------------- | ------------------------- |
| KPIs                | `/api/v1/kpis/`           |
| Criteria            | `/api/v1/criteria/`       |
| Authentication      | `/api/v1/accounts/`       |

### API Documentation

- **Swagger UI**: `http://localhost:8000/`
- **OpenAPI Schema**: `http://localhost:8000/api/schema/`

---

## Authentication

> **Note**: Current implementation does not require authentication tokens.

---

## API Endpoints

---

## Academic Terms

Academic terms represent time periods (semesters, years) for observations and calculations.

### Endpoints

| Method   | Endpoint                               | Description                  |
| -------- | -------------------------------------- | ---------------------------- |
| `GET`    | `/api/v1/kpis/academic-terms/`         | List all academic terms      |
| `POST`   | `/api/v1/kpis/academic-terms/`         | Create a new academic term   |
| `GET`    | `/api/v1/kpis/academic-terms/{id}/`    | Get a specific term by UUID  |
| `PATCH`  | `/api/v1/kpis/academic-terms/{id}/`    | Update a term (partial)      |
| `DELETE` | `/api/v1/kpis/academic-terms/{id}/`    | Delete a term                |

> **⚠️ Important**: The `{id}` path parameter is a **UUID**, not the term's name.

### Data Model

**Output Fields (GET response):**

| Field          | Type    | Notes                              |
| -------------- | ------- | ---------------------------------- |
| `id`           | UUID    | Auto-generated, read-only          |
| `name_arabic`  | string  | Unique Arabic name                 |
| `name_english` | string  | Unique English name, auto-lowercased |
| `start_date`   | string  | Format: `YYYY-MM-DD`              |
| `end_date`     | string  | Format: `YYYY-MM-DD`              |
| `is_active`    | boolean | Default: `true`                    |

**Input Fields (POST — required):**

| Field          | Type    | Required | Notes                              |
| -------------- | ------- | -------- | ---------------------------------- |
| `name_arabic`  | string  | ✅ Yes   | Must be unique                     |
| `name_english` | string  | ✅ Yes   | Must be unique, auto-lowercased    |
| `start_date`   | string  | ✅ Yes   | Format: `YYYY-MM-DD`              |
| `end_date`     | string  | ✅ Yes   | Format: `YYYY-MM-DD`              |

**Input Fields (PATCH — all optional):**

| Field          | Type    | Notes                              |
| -------------- | ------- | ---------------------------------- |
| `name_arabic`  | string  | Must remain unique if changed      |
| `name_english` | string  | Must remain unique if changed      |
| `start_date`   | string  | Date format: `YYYY-MM-DD`         |
| `end_date`     | string  | Date format: `YYYY-MM-DD`         |
| `is_active`    | boolean |                                    |

### Validation Rules

- `name_arabic` and `name_english` must each be **unique**
- `start_date` must be **strictly before** `end_date`
- The `(start_date, end_date)` pair must be **unique** (no two terms with the same date range)
- `name_english` is automatically **lowercased** before saving

### Request Examples

**Create Academic Term (POST)**

```json
POST /api/v1/kpis/academic-terms/
{
  "name_arabic": "خريف 2024",
  "name_english": "Fall 2024",
  "start_date": "2024-09-01",
  "end_date": "2024-12-31"
}
```

**Update Academic Term (PATCH)**

```json
PATCH /api/v1/kpis/academic-terms/3fa85f64-5717-4562-b3fc-2c963f66afa6/
{
  "is_active": false
}
```

### Response Examples

**Success (201 POST / 200 GET & PATCH)**

```json
{
  "id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "name_arabic": "خريف 2024",
  "name_english": "fall 2024",
  "start_date": "2024-09-01",
  "end_date": "2024-12-31",
  "is_active": true
}
```

**Validation Error (400)**

```json
{
  "non_field_errors": ["start_date must be before end_date."]
}
```

```json
{
  "name_english": ["An Academic Term with this English name already exists."],
  "name_arabic": ["An Academic Term with this Arabic name already exists."]
}
```

**Not Found (404)**

```json
{
  "message": "Academic Term Not Found"
}
```

**Delete Success (204)**

```json
{
  "details": "academic term deleted successfully"
}
```

---

## Measurement Units

Units of measurement for KPIs (e.g., Percentage, Count, Ratio).

### Endpoints

| Method   | Endpoint                               | Description             |
| -------- | -------------------------------------- | ----------------------- |
| `GET`    | `/api/v1/kpis/measurement-units/`      | List all units          |
| `POST`   | `/api/v1/kpis/measurement-units/`      | Create a new unit       |
| `GET`    | `/api/v1/kpis/measurement-units/{id}/` | Get a specific unit     |
| `PUT`    | `/api/v1/kpis/measurement-units/{id}/` | Update a unit (full)    |
| `PATCH`  | `/api/v1/kpis/measurement-units/{id}/` | Update a unit (partial) |
| `DELETE` | `/api/v1/kpis/measurement-units/{id}/` | Delete a unit           |

> The `{id}` path parameter is a **UUID**.

### Data Model

**Input Fields (POST/PUT/PATCH):**

| Field          | Type   | Required | Notes                                           |
| -------------- | ------ | -------- | ----------------------------------------------- |
| `name_arabic`  | string | ✅ Yes   | Arabic name of the unit                         |
| `name_english` | string | ✅ Yes   | Short symbol or name (e.g., `%`)               |
| `type_arabic`  | string | Optional | Arabic classification (e.g., نسبة مئوية)       |
| `type_english` | string | Optional | English classification (e.g., `percentage`)    |

**Output Fields (GET):**

| Field          | Type   | Notes                                          |
| -------------- | ------ | ---------------------------------------------- |
| `id`           | UUID   | Auto-generated, read-only                      |
| `name_arabic`  | string |                                                |
| `name_english` | string |                                                |
| `type_arabic`  | string |                                                |
| `type_english` | string |                                                |
| `full_name`    | string | Computed: `name_english (type_english)`, read-only |

### Request Example

```json
POST /api/v1/kpis/measurement-units/
{
  "name_arabic": "نسبة مئوية",
  "name_english": "%",
  "type_arabic": "نسبة مئوية",
  "type_english": "percentage"
}
```

### Response Example

```json
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "name_arabic": "نسبة مئوية",
  "name_english": "%",
  "type_arabic": "نسبة مئوية",
  "type_english": "percentage",
  "full_name": "% (percentage)"
}
```

---

## KPIs (Key Performance Indicators)

The core entity representing a performance metric.

### Endpoints

| Method   | Endpoint                                          | Description                          |
| -------- | ------------------------------------------------- | ------------------------------------ |
| `GET`    | `/api/v1/kpis/kpis/`                             | List all KPIs                        |
| `POST`   | `/api/v1/kpis/kpis/`                             | Create a new KPI                     |
| `GET`    | `/api/v1/kpis/kpis/{code}/`                      | Get a specific KPI by code           |
| `PATCH`  | `/api/v1/kpis/kpis/{code}/`                      | Update a KPI (partial)               |
| `DELETE` | `/api/v1/kpis/kpis/{code}/`                      | Delete a KPI                         |
| `POST`   | `/api/v1/kpis/kpis/{code}/capabilities/add/`     | Add capabilities to a KPI            |
| `POST`   | `/api/v1/kpis/kpis/{code}/capabilities/remove/`  | Remove capabilities from a KPI       |

### Data Model

**Output Fields (GET response):**

| Field                     | Type            | Notes                                         |
| ------------------------- | --------------- | --------------------------------------------- |
| `id`                      | UUID            | Auto-generated, read-only                     |
| `code`                    | string          | Auto-generated (e.g., `KPI-001`), read-only   |
| `name_arabic`             | string          | Unique Arabic name                            |
| `name_english`            | string          | Unique English name, auto-lowercased          |
| `capability_codes`        | array[string]   | Codes of linked capabilities, read-only       |
| `target`                  | object          | Auto-created target object (see below)        |
| `description_arabic`      | string          | Arabic description                            |
| `description_english`     | string          | English description                           |
| `frequency`               | string          | Measurement frequency (see Enums section)     |
| `preferred_trend`         | boolean         | `true` = higher is better                     |
| `formula`                 | string          | Calculation formula, auto-lowercased          |
| `measurement_unit_full_name` | string / null | Full name of measurement unit, read-only   |
| `is_active`               | boolean         | Active status                                 |
| `created_at`              | datetime        | Auto-generated, read-only                     |

**Target object (nested in output):**

| Field           | Type  | Default |
| --------------- | ----- | ------- |
| `target_value`  | float | `0.0`   |
| `tolerance_low` | float | `0.0`   |
| `tolerance_high`| float | `0.0`   |

**Input Fields (POST):**

| Field                 | Type          | Required | Notes                                              |
| --------------------- | ------------- | -------- | -------------------------------------------------- |
| `name_arabic`         | string        | ✅ Yes   | Max 100 chars, must be unique                      |
| `name_english`        | string        | ✅ Yes   | Max 100 chars, must be unique, auto-lowercased     |
| `code`                | string        | Optional | Max 20 chars, must be unique; auto-generated if omitted |
| `description_arabic`  | string        | Optional | Default `""`                                       |
| `description_english` | string        | Optional | Default `""`                                       |
| `frequency`           | string        | Optional | See Frequency enum below; default `""` (empty)     |
| `preferred_trend`     | boolean       | Optional | Default `true`                                     |
| `formula`             | string        | Optional | Auto-lowercased; default `""`                      |
| `measurement_unit_id` | UUID          | Optional | UUID of an existing measurement unit              |
| `capability_codes`    | array[string] | Optional | Codes of **active** capabilities                   |
| `target`              | object        | Optional | If omitted, all values default to `0.0`            |
| `is_active`           | boolean       | Optional | Default `true`                                     |

**Input Fields (PATCH):** All fields are optional; only provided fields are updated.

### Validation Rules

- `name_arabic` must be **unique** across all KPIs
- `name_english` must be **unique** across all KPIs
- `code` must be **unique** if provided
- `measurement_unit_id` must reference an **existing** measurement unit
- `capability_codes` must reference **active** capabilities

### Important Behavior

> **🔔 Auto-Creation of Target**: A `Target` object is **always** created when a KPI is created (one-to-one).
> - If you provide `target` data → those values are used
> - If you omit `target` → all target values default to `0.0`
> - On PATCH, you can send only the target sub-fields you want to update

### Request Examples

**Create KPI — Full (POST)**

```json
POST /api/v1/kpis/kpis/
{
  "name_arabic": "معدل نجاح الطلاب",
  "name_english": "Student Success Rate",
  "code": "SSR-2024",
  "description_arabic": "نسبة الطلاب الذين اجتازوا جميع المقررات",
  "description_english": "Percentage of students who passed all courses",
  "frequency": "SEMESTERLY",
  "preferred_trend": true,
  "formula": "(passed_students / total_students) * 100",
  "measurement_unit_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "capability_codes": ["CAP-001", "CAP-002"],
  "target": {
    "target_value": 85.0,
    "tolerance_low": 5.0,
    "tolerance_high": 2.0
  },
  "is_active": true
}
```

**Create KPI — Minimal (POST)**

```json
POST /api/v1/kpis/kpis/
{
  "name_arabic": "عدد الطلاب المسجلين",
  "name_english": "Student Enrollment Count"
}
```

**Update KPI (PATCH)**

```json
PATCH /api/v1/kpis/kpis/KPI-001/
{
  "description_english": "Updated description",
  "target": {
    "target_value": 90.0
  }
}
```

**Add Capabilities (POST)**

```json
POST /api/v1/kpis/kpis/KPI-001/capabilities/add/
{
  "capability_codes": ["CAP-003", "CAP-004"]
}
```

> Already-attached capabilities are silently ignored (idempotent).

**Remove Capabilities (POST)**

```json
POST /api/v1/kpis/kpis/KPI-001/capabilities/remove/
{
  "capability_codes": ["CAP-001"]
}
```

> Capabilities not currently attached are silently ignored (idempotent).

### Response Examples

**Success (201 POST / 200 GET & PATCH)**

```json
{
  "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "code": "KPI-001",
  "name_arabic": "معدل نجاح الطلاب",
  "name_english": "student success rate",
  "capability_codes": ["CAP-001", "CAP-002"],
  "target": {
    "target_value": 85.0,
    "tolerance_low": 5.0,
    "tolerance_high": 2.0
  },
  "description_arabic": "نسبة الطلاب الذين اجتازوا جميع المقررات",
  "description_english": "percentage of students who passed all courses",
  "frequency": "SEMESTERLY",
  "preferred_trend": true,
  "formula": "(passed_students / total_students) * 100",
  "measurement_unit_full_name": "% (percentage)",
  "is_active": true,
  "created_at": "2024-01-15T10:30:00Z"
}
```

**POST Success (201) — wrapped response**

```json
{
  "status": "success",
  "message": "KPI 'KPI-001' created successfully",
  "data": { ...kpi object... }
}
```

**Validation Error (400)**

```json
{
  "name_arabic": ["KPI Arabic name must be unique."],
  "name_english": ["KPI English name must be unique."]
}
```

**Not Found (404)**

```json
{
  "status": "error",
  "message": "KPI 'KPI-999' not found"
}
```

**Delete Success (200)**

```json
{
  "status": "success",
  "message": "KPI 'KPI-001' deleted successfully"
}
```

---

## Observations

Recorded data points used as inputs to KPI formulas.

### Endpoints

| Method   | Endpoint                                                   | Description                      |
| -------- | ---------------------------------------------------------- | -------------------------------- |
| `GET`    | `/api/v1/kpis/observations/`                              | List all observations            |
| `POST`   | `/api/v1/kpis/observations/`                              | Create a new observation         |
| `GET`    | `/api/v1/kpis/observations/{id}/`                         | Get a specific observation       |
| `PATCH`  | `/api/v1/kpis/observations/{id}/`                         | Update an observation (partial)  |
| `DELETE` | `/api/v1/kpis/observations/{id}/`                         | Delete an observation            |
| `POST`   | `/api/v1/kpis/observations/{id}/kpis/add/`                | Add KPIs to an observation       |
| `POST`   | `/api/v1/kpis/observations/{id}/kpis/remove/`             | Remove KPIs from an observation  |

> The `{id}` path parameter is a **UUID**.

### Data Model

**Output Fields (GET response):**

| Field                 | Type          | Notes                                                  |
| --------------------- | ------------- | ------------------------------------------------------ |
| `id`                  | UUID          | Auto-generated, read-only                              |
| `variable`            | string        | The observation variable name, auto-lowercased         |
| `value`               | float         | The measured value (must be ≥ 0)                       |
| `description_arabic`  | string        | Arabic description                                     |
| `description_english` | string        | English description                                    |
| `kpis`                | array[string] | List of KPI **codes** linked to this observation       |
| `academic_term`       | string        | English name of the linked academic term (read-only)   |
| `created_at`          | datetime      | Auto-generated, read-only                              |
| `is_active`           | boolean       | Active status                                          |

**Input Fields (POST):**

| Field                 | Type    | Required | Notes                                                                |
| --------------------- | ------- | -------- | -------------------------------------------------------------------- |
| `variable`            | string  | ✅ Yes   | Max 50 chars; auto-lowercased; unique per `(variable, academic_term)` |
| `value`               | float   | ✅ Yes   | Must be **≥ 0**                                                      |
| `academic_term`       | UUID    | ✅ Yes   | UUID of an **active** academic term                                  |
| `description_arabic`  | string  | Optional | Default `""`                                                         |
| `description_english` | string  | Optional | Default `""`                                                         |
| `is_active`           | boolean | Optional | Default `true`                                                       |

**Input Fields (PATCH):** All fields are optional; `kpis` cannot be updated here — use the dedicated add/remove endpoints.

> **⚠️ Key changes from previous version:**
> - **`variable`** replaces `name_arabic` / `name_english` — there is now a **single** variable field (string, max 50 chars)
> - **`academic_term`** is now sent as a **UUID**, not a name string
> - **`value`** must be **≥ 0** (negative values are rejected)
> - **`kpis`** in responses returns an **array of KPI codes** (not nested objects)
> - **KPI links** must be managed via dedicated `add/remove` endpoints (not in POST/PATCH)

### Validation Rules

- `variable` is **required**, max 50 chars, auto-lowercased
- `(variable, academic_term)` combination must be **unique** among active observations
- `value` is **required** and must be `>= 0`
- `academic_term` must reference an **existing, active** academic term
- Academic term is validated to be active — inactive terms cannot accept new observations

### Request Examples

**Create Observation (POST)**

```json
POST /api/v1/kpis/observations/
{
  "variable": "total_enrolled_students",
  "value": 1200,
  "academic_term": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "description_arabic": "العدد الإجمالي للطلاب المسجلين",
  "description_english": "Total number of enrolled students",
  "is_active": true
}
```

**Update Observation (PATCH)**

```json
PATCH /api/v1/kpis/observations/a1b2c3d4-e5f6-7890-abcd-ef1234567890/
{
  "value": 1250
}
```

**Add KPIs to Observation (POST)**

```json
POST /api/v1/kpis/observations/a1b2c3d4-e5f6-7890-abcd-ef1234567890/kpis/add/
{
  "kpi_codes": ["KPI-001", "KPI-002"]
}
```

> Already-attached KPIs are silently ignored (idempotent).

**Remove KPIs from Observation (POST)**

```json
POST /api/v1/kpis/observations/a1b2c3d4-e5f6-7890-abcd-ef1234567890/kpis/remove/
{
  "kpi_codes": ["KPI-001"]
}
```

> KPIs not currently attached are silently ignored (idempotent).

### Response Examples

**Success (201 POST / 200 GET & PATCH)**

```json
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "variable": "total_enrolled_students",
  "value": 1200,
  "description_arabic": "العدد الإجمالي للطلاب المسجلين",
  "description_english": "Total number of enrolled students",
  "kpis": ["KPI-001", "KPI-002"],
  "academic_term": "fall 2024",
  "created_at": "2024-09-01T10:00:00Z",
  "is_active": true
}
```

**POST Success (201) — wrapped response**

```json
{
  "status": "success",
  "message": "Observation 'total_enrolled_students' created successfully",
  "data": { ...observation object... }
}
```

**Validation Error (400) — inactive term**

```json
{
  "academic_term": ["Academic term 'fall 2024' is not active and cannot accept new observations."]
}
```

**Validation Error (400) — duplicate variable/term combination**

```json
{
  "variable": ["An observation with the variable 'total_enrolled_students' already exists for the academic term 'fall 2024'."]
}
```

**Not Found (404)**

```json
{
  "status": "error",
  "message": "Observation 'a1b2c3d4-...' not found"
}
```

**Delete Success (200)**

```json
{
  "status": "success",
  "message": "Observation 'a1b2c3d4-...' deleted successfully"
}
```

---

## KPI Calculations

Calculate KPI values based on observations and formulas.

### Endpoint

| Method | Endpoint                                     | Description              |
| ------ | -------------------------------------------- | ------------------------ |
| `GET`  | `/api/v1/kpis/calculate/{kpi_code}/?academic-term-id={uuid}` | Calculate KPI value |

> **⚠️ URL changed**: The path is now `/api/v1/kpis/calculate/{kpi_code}/` (not `/api/v1/kpis/kpis/{code}/calculate/`).

### Parameters

| Parameter         | Location      | Type   | Required | Notes                             |
| ----------------- | ------------- | ------ | -------- | --------------------------------- |
| `kpi_code`        | path          | string | ✅ Yes   | The code of the KPI (e.g., `KPI-001`) |
| `academic-term-id`| query string  | UUID   | ✅ Yes   | UUID of the academic term         |

### Validation Rules

- `kpi_code` must reference an existing KPI
- `academic-term-id` query parameter is **required** and must be a valid UUID of an existing term
- At least one observation must be linked to the KPI in the given term

### Request Example

```http
GET /api/v1/kpis/calculate/KPI-001/?academic-term-id=3fa85f64-5717-4562-b3fc-2c963f66afa6
```

### Response Examples

**Success (200)**

```json
{
  "kpi_name": "student success rate",
  "kpi_code": "KPI-001",
  "academic_term_id": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "value": 87.5,
  "kpi_target": {
    "target_value": 85.0,
    "tolerance_low": 5.0,
    "tolerance_high": 2.0
  },
  "status": "success"
}
```

> `kpi_target` will be `null` if the KPI has no target configured.

**Missing Parameter (400)**

```json
{
  "status": "error",
  "message": "Missing required query parameter: 'academic-term-id'",
  "details": {
    "parameter": "academic-term-id",
    "required": true
  }
}
```

**No Observations (400)**

```json
{
  "status": "error",
  "message": "...",
  "field_errors": {
    "kpi_code": "KPI-001",
    "academic_term_id": "3fa85f64-..."
  }
}
```

**Not Found (404)**

```json
{
  "status": "error",
  "message": "KPI 'KPI-001' not found"
}
```

**Server Error (500)**

```json
{
  "status": "error",
  "message": "Failed to calculate KPI value",
  "details": "Division by zero in formula evaluation"
}
```

---

## Criteria

Criteria represent assessment categories with weights and maturity levels.

### Endpoints

| Method   | Endpoint                                 | Description              |
| -------- | ---------------------------------------- | ------------------------ |
| `GET`    | `/api/v1/criteria/criterion/`            | List all criteria        |
| `POST`   | `/api/v1/criteria/criterion/`            | Create a new criterion   |
| `GET`    | `/api/v1/criteria/criterion/{code}/`     | Get a criterion by code  |
| `PATCH`  | `/api/v1/criteria/criterion/{code}/`     | Update a criterion       |
| `DELETE` | `/api/v1/criteria/criterion/{code}/`     | Delete a criterion       |

### Data Model

**Output Fields (GET response):**

| Field                   | Type    | Notes                                         |
| ----------------------- | ------- | --------------------------------------------- |
| `code`                  | string  | Auto-generated (e.g., `CRIT-001`), read-only  |
| `name_arabic`           | string  | Unique Arabic name, max 50 chars              |
| `name_english`          | string  | Unique English name, max 50 chars, auto-lowercased |
| `weight`                | float   | Between `0.0` and `1.0`                       |
| `description_arabic`    | string  | Arabic description                            |
| `description_english`   | string  | English description                           |
| `maturity_level_arabic` | string  | Arabic maturity label (e.g., `منخفض`)         |
| `maturity_level_english`| string  | English maturity label (e.g., `low`)          |
| `is_active`             | boolean | Active status                                 |
| `capability_count`      | integer | Number of linked capabilities, read-only      |

**Input Fields (POST):**

| Field                   | Type    | Required | Notes                                                  |
| ----------------------- | ------- | -------- | ------------------------------------------------------ |
| `name_arabic`           | string  | ✅ Yes   | Max 50 chars, must be unique                           |
| `name_english`          | string  | ✅ Yes   | Max 50 chars, must be unique, auto-lowercased          |
| `code`                  | string  | Optional | Max 100 chars, must be unique; auto-generated if omitted |
| `weight`                | float   | Optional | Default `0.0`; must be between `0.0` and `1.0`        |
| `description_arabic`    | string  | Optional | Default `""`                                           |
| `description_english`   | string  | Optional | Default `""`                                           |
| `maturity_level_arabic` | string  | Optional | Default `"منخفض"` (low in Arabic)                      |
| `maturity_level_english`| string  | Optional | Default `"low"`                                        |
| `is_active`             | boolean | Optional | Default `true`                                         |

**Input Fields (PATCH):** All fields are optional.

### Validation Rules

- `name_arabic` and `name_english` must be **unique**
- `weight` must be between `0.0` and `1.0`
- `code` must be unique if provided

### Request Examples

**Create Criterion (POST)**

```json
POST /api/v1/criteria/criterion/
{
  "name_arabic": "جودة البيانات",
  "name_english": "Data Quality",
  "weight": 0.75,
  "description_arabic": "يقيس جودة جمع البيانات والتحقق منها",
  "description_english": "Measures the quality of data collection and validation",
  "maturity_level_arabic": "مرتفع",
  "maturity_level_english": "high",
  "is_active": true
}
```

**Update Criterion (PATCH)**

```json
PATCH /api/v1/criteria/criterion/CRIT-001/
{
  "weight": 0.85,
  "is_active": false
}
```

### Response Examples

**Success (201 POST / 200 GET & PATCH)**

```json
{
  "code": "CRIT-001",
  "name_arabic": "جودة البيانات",
  "name_english": "data quality",
  "weight": 0.75,
  "description_arabic": "يقيس جودة جمع البيانات والتحقق منها",
  "description_english": "Measures the quality of data collection and validation",
  "maturity_level_arabic": "مرتفع",
  "maturity_level_english": "high",
  "is_active": true,
  "capability_count": 0
}
```

**Validation Error (400)**

```json
{
  "name_arabic": ["A criterion with this Arabic name already exists."],
  "name_english": ["A criterion with this English name already exists."],
  "weight": ["Weight must be between 0.0 and 1.0."]
}
```

**Not Found (404)**

```json
{
  "detail": "Criterion not found"
}
```

**Delete Success (204)**

```json
{
  "details": "Criterion Deleted Successfully"
}
```

> **⚠️ Warning**: Deleting a criterion will **CASCADE DELETE** all associated capabilities.

---

## Capabilities

Capabilities represent specific competency areas linked to a criterion.

### Endpoints

| Method   | Endpoint                              | Description               |
| -------- | ------------------------------------- | ------------------------- |
| `GET`    | `/api/v1/criteria/capability/`        | List all capabilities     |
| `POST`   | `/api/v1/criteria/capability/`        | Create a new capability   |
| `GET`    | `/api/v1/criteria/capability/{code}/` | Get a capability by code  |
| `PATCH`  | `/api/v1/criteria/capability/{code}/` | Update a capability       |
| `DELETE` | `/api/v1/criteria/capability/{code}/` | Deactivate a capability   |

### Data Model

**Output Fields (GET response):**

| Field                   | Type   | Notes                                                |
| ----------------------- | ------ | ---------------------------------------------------- |
| `code`                  | string | Auto-generated (e.g., `CAP-001`), read-only          |
| `name_arabic`           | string | Unique Arabic name, max 50 chars                     |
| `name_english`          | string | Unique English name, max 50 chars, auto-lowercased   |
| `criterion`             | object | Nested criterion: `{ code, name_arabic, name_english }` |
| `description_arabic`    | string | Arabic description                                   |
| `description_english`   | string | English description                                  |
| `maturity_level_arabic` | string | Arabic maturity label                                |
| `maturity_level_english`| string | English maturity label                               |
| `is_active`             | boolean| Active status                                        |

> **Note**: `weight` is an input field but is **not included** in the output serializer.

**Input Fields (POST):**

| Field                   | Type    | Required | Notes                                                  |
| ----------------------- | ------- | -------- | ------------------------------------------------------ |
| `name_arabic`           | string  | ✅ Yes   | Max 50 chars, must be unique                           |
| `name_english`          | string  | ✅ Yes   | Max 50 chars, must be unique, auto-lowercased          |
| `criterion_code`        | string  | ✅ Yes   | Code of an existing criterion                         |
| `code`                  | string  | Optional | Max 100 chars, must be unique; auto-generated if omitted |
| `description_arabic`    | string  | Optional | Default `""`                                           |
| `description_english`   | string  | Optional | Default `""`                                           |
| `maturity_level_arabic` | string  | Optional | Default `"low"`                                        |
| `maturity_level_english`| string  | Optional | Default `"low"`                                        |
| `is_active`             | boolean | Optional | Default `true`                                         |

**Input Fields (PATCH):** All fields are optional.

### Validation Rules

- `name_arabic` and `name_english` must be **unique**
- `criterion_code` must reference an **existing** criterion
- `code` must be unique if provided

### Request Examples

**Create Capability (POST)**

```json
POST /api/v1/criteria/capability/
{
  "name_arabic": "التحقق من البيانات",
  "name_english": "Data Validation",
  "criterion_code": "CRIT-001",
  "description_arabic": "القدرة على التحقق من البيانات الواردة",
  "description_english": "Ability to validate incoming data",
  "maturity_level_arabic": "متوسط",
  "maturity_level_english": "medium",
  "is_active": true
}
```

**Update Capability (PATCH)**

```json
PATCH /api/v1/criteria/capability/CAP-001/
{
  "maturity_level_english": "high"
}
```

### Response Examples

**Success (201 POST / 200 GET & PATCH)**

```json
{
  "code": "CAP-001",
  "name_arabic": "التحقق من البيانات",
  "name_english": "data validation",
  "criterion": {
    "code": "CRIT-001",
    "name_arabic": "جودة البيانات",
    "name_english": "data quality"
  },
  "description_arabic": "القدرة على التحقق من البيانات الواردة",
  "description_english": "Ability to validate incoming data",
  "maturity_level_arabic": "متوسط",
  "maturity_level_english": "medium",
  "is_active": true
}
```

**Validation Error (400)**

```json
{
  "name_arabic": ["A capability with this Arabic name already exists."],
  "name_english": ["A capability with this English name already exists."],
  "criterion_code": ["The selected criterion is either inactive or does not exist."]
}
```

**Not Found (404)**

```json
{
  "detail": "Capability CAP-999 not found."
}
```

**Delete Success (204)**

```json
{
  "message": "Capability deactivated successfully"
}
```

---

## Response Formats

### HTTP Status Codes

| Code  | Meaning                | When Used                                                         |
| ----- | ---------------------- | ----------------------------------------------------------------- |
| `200` | OK                     | Successful GET, PATCH requests; successful capability add/remove  |
| `201` | Created                | Successful POST (create) requests                                 |
| `204` | No Content             | Successful DELETE requests (body contains a message)             |
| `400` | Bad Request            | Validation errors, missing required fields                        |
| `404` | Not Found              | Resource does not exist                                           |
| `500` | Internal Server Error  | Unexpected server errors                                          |

### Success Response Patterns

**GET List (200)**

```json
[
  { "id": "uuid1", "field1": "value1" },
  { "id": "uuid2", "field1": "value2" }
]
```

**GET Single (200)**

```json
{ "id": "uuid", "field1": "value1" }
```

**POST Created (201) — resource returned directly**

```json
{ "id": "uuid", "code": "KPI-001", ...fields }
```

**POST Created (201) — wrapped in success envelope (KPIs, Observations)**

```json
{
  "status": "success",
  "message": "KPI 'KPI-001' created successfully",
  "data": { ...resource object }
}
```

**DELETE Success (204)**

```json
{ "details": "Resource deleted successfully" }
```

### Error Response Patterns

**Field Validation Error (400)**

```json
{ "field_name": ["Error message"] }
```

**Non-Field / Cross-Field Error (400)**

```json
{ "non_field_errors": ["Error message"] }
```

**Not Found (404)**

```json
{ "status": "error", "message": "Resource 'CODE' not found" }
```
or

```json
{ "detail": "Resource not found" }
```

**Server Error (500)**

```json
{
  "status": "error",
  "message": "Error description",
  "details": "Additional error details"
}
```

---

## Validation Rules Summary

### Common Rules

| Field Type        | Rule                                               |
| ----------------- | -------------------------------------------------- |
| Required fields   | Cannot be null, empty, or omitted on POST          |
| Unique fields     | Names and codes must be unique across the system   |
| Foreign keys      | Must reference existing records                    |
| Dates             | Format: `YYYY-MM-DD`                               |
| UUIDs             | Must be valid UUID format                          |
| Booleans          | `true` or `false`                                  |
| Floats            | Valid numbers                                      |

### Resource-Specific Rules

**Academic Terms:**
- `start_date` < `end_date` (strictly)
- `(start_date, end_date)` must be unique (no overlapping terms with same date range)
- `name_english` auto-lowercased

**KPIs:**
- `name_arabic` and `name_english` unique; `name_english` auto-lowercased
- `formula` auto-lowercased
- `capability_codes` must reference active capabilities
- A Target is always created (defaults to `0.0`)

**Observations:**
- `variable` (max 50 chars) is auto-lowercased
- `(variable, academic_term)` must be unique among active observations
- `value` must be **≥ 0**
- `academic_term` must be **active** (pass UUID, not name)

**Criteria:**
- `weight` between `0.0` and `1.0`
- `name_english` auto-lowercased

**Capabilities:**
- `criterion_code` must reference an **existing** criterion
- `name_english` auto-lowercased

---

## Identifier Types by Resource

| Resource         | URL Identifier        | Example                        |
| ---------------- | --------------------- | ------------------------------ |
| Academic Term    | `id` (UUID)           | `3fa85f64-5717-4562-b3fc-...`  |
| Measurement Unit | `id` (UUID)           | `a1b2c3d4-e5f6-7890-abcd-...`  |
| KPI              | `code` (string)       | `KPI-001`                      |
| Observation      | `id` (UUID)           | `a1b2c3d4-e5f6-7890-abcd-...`  |
| Criterion        | `code` (string)       | `CRIT-001`                     |
| Capability       | `code` (string)       | `CAP-001`                      |

---

## Typical Workflow

```mermaid
graph TD
    A[1. Create Academic Term] --> B[2. Create Measurement Units]
    B --> C[3. Create Criteria]
    C --> D[4. Create Capabilities linked to Criteria]
    D --> E[5. Create KPIs linked to Capabilities + Units]
    E --> F[6. Create Observations linked to Academic Term]
    F --> G[7. Add KPI links to Observations]
    G --> H[8. Calculate KPI for Academic Term]
```

### Key Relationships

```mermaid
graph TD
    AT[Academic Term] -->|referenced by| OBS[Observation]
    OBS -->|linked to M2M| KPI[KPI]
    KPI -->|one-to-one| TGT[Target]
    KPI -->|FK| MU[Measurement Unit]
    KPI -->|many-to-many| CAP[Capability]
    CAP -->|FK| CRIT[Criterion]
```

| Relationship                 | Type          |
| ---------------------------- | ------------- |
| KPI ↔ Target                | One-to-one    |
| KPI ↔ Observations          | Many-to-many  |
| KPI ↔ Capabilities          | Many-to-many  |
| Observation ↔ Academic Term | Many-to-one   |
| KPI ↔ Measurement Unit      | Many-to-one   |
| Capability ↔ Criterion      | Many-to-one   |

---

## Auto-Generated Fields

| Resource    | Field    | Pattern    | When                          |
| ----------- | -------- | ---------- | ----------------------------- |
| KPI         | `code`   | `KPI-001`  | Auto-incremented on POST if not provided |
| Criterion   | `code`   | `CRIT-001` | Auto-incremented on POST if not provided |
| Capability  | `code`   | `CAP-001`  | Auto-incremented on POST if not provided |
| KPI         | `target` | `{0,0,0}`  | Always created, defaults all to `0.0` |
| Academic Term | `id`   | UUID       | Always auto-generated         |
| Observation | `id`     | UUID       | Always auto-generated         |

---

### 🔧 Testing

- **Swagger UI**: `http://localhost:8000/` — interactive endpoint testing
- **OpenAPI Schema**: `http://localhost:8000/api/schema/`

### 📝 Naming Conventions

- `name_english` fields are always automatically **lowercased** before saving
- `variable` in Observation is automatically **lowercased**
- `formula` in KPI is automatically **lowercased**
- Codes (`KPI-001`, `CRIT-001`, `CAP-001`) are auto-generated with prefix + sequential number

### 🔒 Data Integrity Notes

- Deleting a **Criterion** cascade-deletes all its **Capabilities**
- Deleting an **Academic Term** cascade-deletes all its **Observations**
- Deleting a **KPI** cascade-deletes its **Target**
- Capability `DELETE` is a **soft delete** (deactivates rather than removes)
- Always verify an Academic Term is **active** before linking Observations to it

---

**Last Updated**: 2026-02-23

