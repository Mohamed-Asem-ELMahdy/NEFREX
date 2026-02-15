# Frontend Integration Guide - NEFREX Backend API

> **📚 Complete guide for frontend developers integrating with the NEFREX backend**

[[_TOC_]]

---

## Minimum Requirements

### Environment Setup

- **Node.js**: v16.x or higher (for development tools)
- **Package Manager**: npm or yarn
- **HTTP Client**: axios, fetch, or similar
- **Base URL**: `http://localhost:8000` (development) or your production URL

### Required Headers

```javascript
{
  'Content-Type': 'application/json',
  'Accept': 'application/json'
}
```

### Recommended Libraries

- **HTTP Client**: `axios` or native `fetch`
- **State Management**: Redux, Zustand, or Context API
- **Form Validation**: Formik, React Hook Form, or Yup
- **Date Handling**: date-fns or day.js

---

## Base URL \u0026 API Structure

All API endpoints are prefixed with:

```
/api/v1/
```

### Complete Base URLs

- **KPIs Module**: `/api/v1/kpis/`
- **Criteria Module**: `/api/v1/criteria/`

### API Documentation

Interactive API documentation is available at:

- **Swagger UI**: `http://localhost:8000/` (root URL)
- **OpenAPI Schema**: `http://localhost:8000/api/schema/`

---

## Authentication

> **Note**: Current implementation does not require authentication. If authentication is added in the future, you'll need to include an `Authorization` header with a bearer token.

```javascript
// Future implementation (when authentication is added)
headers: {
  'Authorization': 'Bearer YOUR_TOKEN_HERE',
  'Content-Type': 'application/json'
}
```

---

## API Endpoints

---

## Academic Terms

Academic terms represent time periods for observations and calculations.

### Endpoints

| Method   | Endpoint                              | Description                 |
| -------- | ------------------------------------- | --------------------------- |
| `GET`    | `/api/v1/kpis/academic-terms/`        | List all academic terms     |
| `POST`   | `/api/v1/kpis/academic-terms/`        | Create a new academic term  |
| `GET`    | `/api/v1/kpis/academic-terms/{name}/` | Get a specific term by name |
| `PATCH`  | `/api/v1/kpis/academic-terms/{name}/` | Update a term               |
| `DELETE` | `/api/v1/kpis/academic-terms/{name}/` | Delete a term               |

### Data Model

**Fields:**

- `name` (string, required on POST): Unique identifier, automatically lowercased
- `start_date` (string, required on POST): Format: `YYYY-MM-DD`
- `end_date` (string, required on POST): Format: `YYYY-MM-DD`
- `is_active` (boolean, optional): Defaults to `true`

### Validation Rules

✅ **POST Validations:**

- `name` is **required** and must be **unique**
- `start_date` is **required** and must be a valid date
- `end_date` is **required** and must be a valid date
- `start_date` must be **before** `end_date`
- Date range must be **unique** (no overlapping terms with same dates)
- Names are automatically **converted to lowercase**

⚙️ **PATCH Validations:**

- All fields are optional
- If updating dates, `start_date` must still be before `end_date`
- Name uniqueness is still enforced

### Request Examples

**Create Academic Term (POST)**

```json
POST /api/v1/kpis/academic-terms/
{
  "name": "Fall 2024",
  "start_date": "2024-09-01",
  "end_date": "2024-12-31"
}
```

**Update Academic Term (PATCH)**

```json
PATCH /api/v1/kpis/academic-terms/fall%202024/
{
  "is_active": false
}
```

### Response Examples

**Success Response (200/201)**

```json
{
  "name": "fall 2024",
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

**Unique Error (400)**

```json
{
  "name": ["An Academic Term with this name already exists."]
}
```

**Not Found (404)**

```json
{
  "status": "error",
  "message": "Academic Term 'spring 2025' not found"
}
```

**Delete Success (200)**

```json
{
  "status": "success",
  "message": "Academic Term 'fall 2024' deleted successfully"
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

### Data Model

**Fields:**

- `id` (UUID, read-only): Auto-generated unique identifier
- `name` (string, required): Short name (e.g., "%")
- `type` (string, optional): Type classification
- `full_name` (string, optional): Full descriptive name (e.g., "Percentage")

### Request Example

```json
POST /api/v1/kpis/measurement-units/
{
  "name": "%",
  "type": "percentage",
  "full_name": "Percentage"
}
```

### Response Example

```json
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "name": "%",
  "type": "percentage",
  "full_name": "Percentage"
}
```

---

## KPIs (Key Performance Indicators)

The core entity representing a performance metric.

### Endpoints

| Method   | Endpoint                    | Description                |
| -------- | --------------------------- | -------------------------- |
| `GET`    | `/api/v1/kpis/kpis/`        | List all KPIs              |
| `POST`   | `/api/v1/kpis/kpis/`        | Create a new KPI           |
| `GET`    | `/api/v1/kpis/kpis/{code}/` | Get a specific KPI by code |
| `PATCH`  | `/api/v1/kpis/kpis/{code}/` | Update a KPI               |
| `DELETE` | `/api/v1/kpis/kpis/{code}/` | Delete a KPI               |

### Data Model

**Output Fields (GET):**

- `id` (UUID, read-only): Auto-generated unique identifier
- `code` (string, read-only): Auto-generated code (e.g., "KPI-001")
- `name` (string): Unique KPI name
- `description` (string): Detailed description
- `frequency` (string): One of `ANNUALLY`, `MONTHLY`, `WEEKLY`, `SEMESTERLY`
- `preferred_trend` (boolean): `true` = higher is better, `false` = lower is better
- `formula` (string): Mathematical formula for calculation
- `measurement_unit_full_name` (string, read-only): Full name of measurement unit
- `capability_codes` (array of strings, read-only): Related capability codes
- `target` (object): Target values
  - `target_value` (float): Target value
  - `tolerance_low` (float): Lower tolerance
  - `tolerance_high` (float): Upper tolerance
- `is_active` (boolean): Active status
- `created_at` (datetime, read-only): Creation timestamp

**Input Fields (POST/PATCH):**

- `name` (string, **required on POST**): Unique name, max 100 chars
- `code` (string, optional): Custom code, max 30 chars (auto-generated if omitted)
- `description` (string, optional): Description text
- `frequency` (string, optional): Default is `ANNUALLY`
- `preferred_trend` (boolean, optional): Default is `true`
- `formula` (string, optional): Formula for calculations
- `measurement_unit_id` (UUID, optional): ID of measurement unit
- `capability_codes` (array of strings, optional): Capability codes to link
- `target` (object, optional): Target configuration
  - `target_value` (float, optional): Default is `0.0`
  - `tolerance_low` (float, optional): Default is `0.0`
  - `tolerance_high` (float, optional): Default is `0.0`
- `is_active` (boolean, optional): Default is `true`

### Validation Rules

✅ **POST Validations:**

- `name` is **required** and must be **unique**
- `code` must be **unique** if provided
- `frequency` must be one of: `ANNUALLY`, `MONTHLY`, `WEEKLY`, `SEMESTERLY`
- `measurement_unit_id` must exist if provided
- `capability_codes` must reference **active** capabilities

⚙️ **PATCH Validations:**

- All fields are optional (partial update)
- Validation rules apply to provided fields
- Omitted fields are not updated

### Important Logic

> **🔔 Auto-Creation of Target**: When you create a KPI, the backend **automatically creates a Target** object:
>
> - If you provide `target` data, those values are used
> - If you **don't** provide `target`, default values (all `0.0`) are created
> - Target has a **one-to-one relationship** with KPI
> - When updating, you can send only the target fields you want to change

### Request Examples

**Create KPI - Full (POST)**

```json
POST /api/v1/kpis/kpis/
{
  "name": "Student Success Rate",
  "code": "SSR-2024",
  "description": "Percentage of students who pass all courses",
  "frequency": "SEMESTERLY",
  "preferred_trend": true,
  "formula": "(passed_students / total_students) * 100",
  "measurement_unit_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "capability_codes": ["CAP-01", "CAP-02"],
  "target": {
    "target_value": 85.0,
    "tolerance_low": 5.0,
    "tolerance_high": 2.0
  },
  "is_active": true
}
```

**Create KPI - Minimal (POST)**

```json
POST /api/v1/kpis/kpis/
{
  "name": "Student Enrollment Count"
}
```

**Update KPI - Partial (PATCH)**

```json
PATCH /api/v1/kpis/kpis/KPI-001/
{
  "description": "Updated description",
  "target": {
    "target_value": 90.0
  }
}
```

### Response Examples

**Success Response (200/201)**

```json
{
  "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "code": "KPI-001",
  "name": "Student Success Rate",
  "description": "Percentage of students who pass all courses",
  "frequency": "SEMESTERLY",
  "preferred_trend": true,
  "formula": "(passed_students / total_students) * 100",
  "measurement_unit_full_name": "Percentage",
  "capability_codes": ["CAP-01", "CAP-02"],
  "target": {
    "target_value": 85.0,
    "tolerance_low": 5.0,
    "tolerance_high": 2.0
  },
  "is_active": true,
  "created_at": "2024-01-15T10:30:00Z"
}
```

**Validation Error (400)**

```json
{
  "name": ["KPI name must be unique."]
}
```

**Not Found (404)**

```json
{
  "status": "error",
  "message": "KPI with code 'KPI-999' not found"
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

Recorded data points used to calculate KPIs.

### Endpoints

| Method   | Endpoint                          | Description                |
| -------- | --------------------------------- | -------------------------- |
| `GET`    | `/api/v1/kpis/observations/`      | List all observations      |
| `POST`   | `/api/v1/kpis/observations/`      | Create a new observation   |
| `GET`    | `/api/v1/kpis/observations/{id}/` | Get a specific observation |
| `PATCH`  | `/api/v1/kpis/observations/{id}/` | Update an observation      |
| `DELETE` | `/api/v1/kpis/observations/{id}/` | Delete an observation      |

### Data Model

**Output Fields (GET):**

- `id` (UUID, read-only): Auto-generated unique identifier
- `name` (string): Observation name
- `value` (float): Measured value
- `description` (string): Description
- `academic_term` (string, read-only): Name of the academic term
- `kpis` (array, read-only): Linked KPIs with `name` and `code`

**Input Fields (POST/PATCH):**

- `name` (string, **required on POST**): Max 255 chars
- `value` (float, **required on POST**): The measured value
- `academic_term` (string, **required on POST**): Must match existing term name
- `description` (string, optional): Max 255 chars
- `kpis` (array of strings, optional): KPI codes to link

### Validation Rules

✅ **POST Validations:**

- `name` is **required** (max 255 chars)
- `value` is **required** and must be a valid float
- `academic_term` is **required** and must exist in database
- `kpis` (if provided) must reference existing KPI codes

⚙️ **PATCH Validations:**

- All fields are optional
- Academic term must exist if updating
- KPI codes must exist if updating

### Request Examples

**Create Observation (POST)**

```json
POST /api/v1/kpis/observations/
{
  "name": "Total Students Fall 2024",
  "value": 1200,
  "description": "Total number of enrolled students",
  "academic_term": "fall 2024",
  "kpis": ["KPI-001", "KPI-002"]
}
```

**Update Observation (PATCH)**

```json
PATCH /api/v1/kpis/observations/a1b2c3d4-e5f6-7890-abcd-ef1234567890/
{
  "value": 1250
}
```

### Response Examples

**Success Response (200/201)**

```json
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "name": "Total Students Fall 2024",
  "value": 1200,
  "description": "Total number of enrolled students",
  "academic_term": "fall 2024",
  "kpis": [
    {
      "name": "Student Success Rate",
      "code": "KPI-001"
    },
    {
      "name": "Enrollment Growth",
      "code": "KPI-002"
    }
  ]
}
```

**Not Found (404)**

```json
{
  "status": "error",
  "message": "Observation 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' not found"
}
```

**Delete Success (200)**

```json
{
  "status": "success",
  "message": "Observation 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' deleted successfully"
}
```

---

## KPI Calculations

Calculate KPI values based on observations and formulas.

### Endpoint

| Method | Endpoint                                                   | Description         |
| ------ | ---------------------------------------------------------- | ------------------- |
| `GET`  | `/api/v1/kpis/kpis/{code}/calculate/?academic-term={term}` | Calculate KPI value |

### Parameters

- `code` (path parameter, **required**): The unique code of the KPI
- `academic-term` (query parameter, **required**): The name of the academic term

### Validation Rules

✅ **Validations:**

- `code` must reference an existing KPI
- `academic-term` query parameter is **required**
- `academic-term` must exist in database
- At least one observation must exist for the KPI in the specified term

### Request Example

```http
GET /api/v1/kpis/kpis/KPI-001/calculate/?academic-term=fall%202024
```

### Response Examples

**Success Response (200)**

```json
{
  "kpi_name": "Student Success Rate",
  "kpi_code": "KPI-001",
  "academic_term": "fall 2024",
  "value": 87.5,
  "kpi_target": {
    "target_value": 85.0,
    "tolerance_low": 5.0,
    "tolerance_high": 2.0
  },
  "status": "success"
}
```

**Missing Parameter (400)**

```json
{
  "status": "error",
  "message": "Missing required query parameter: 'academic-term'",
  "details": {
    "parameter": "academic-term",
    "required": true
  }
}
```

**No Observations (400)**

```json
{
  "status": "error",
  "message": "Cannot calculate KPI: No observations found for KPI 'KPI-001' in academic term 'fall 2024'",
  "field_errors": {
    "kpi_code": "KPI-001",
    "academic_term": "fall 2024"
  }
}
```

**Calculation Error (500)**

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

| Method   | Endpoint                             | Description              |
| -------- | ------------------------------------ | ------------------------ |
| `GET`    | `/api/v1/criteria/criterion/`        | List all criteria        |
| `POST`   | `/api/v1/criteria/criterion/`        | Create a new criterion   |
| `GET`    | `/api/v1/criteria/criterion/{code}/` | Get a specific criterion |
| `PATCH`  | `/api/v1/criteria/criterion/{code}/` | Update a criterion       |
| `DELETE` | `/api/v1/criteria/criterion/{code}/` | Delete a criterion       |

### Data Model

**Fields:**

- `code` (string, read-only): Auto-generated code (e.g., "CRIT-001")
- `name` (string, **required on POST**): Unique name, max 50 chars
- `weight` (float, optional): Value between 0.0 and 1.0, default is `0.0`
- `description` (string, optional): Description text
- `maturity_level` (string, optional): One of `LOW`, `MEDIUM`, `HIGH`, default is `LOW`
- `is_active` (boolean, optional): Default is `true`
- `capability_count` (integer, read-only): Number of linked capabilities

### Validation Rules

✅ **POST Validations:**

- `name` is **required** and must be **unique**
- `weight` must be between `0.0` and `1.0`
- `maturity_level` must be one of: `LOW`, `MEDIUM`, `HIGH`

⚙️ **PATCH Validations:**

- All fields are optional
- Name uniqueness is enforced if updating

### Request Examples

**Create Criterion (POST)**

```json
POST /api/v1/criteria/criterion/
{
  "name": "Data Quality",
  "weight": 0.75,
  "description": "Measures the quality of data collection and validation",
  "maturity_level": "HIGH",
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

**Success Response (200/201)**

```json
{
  "code": "CRIT-001",
  "name": "Data Quality",
  "weight": 0.75,
  "description": "Measures the quality of data collection and validation",
  "maturity_level": "HIGH",
  "is_active": true,
  "capability_count": 3
}
```

**Validation Error (400)**

```json
{
  "name": ["A criterion with this name already exists."],
  "weight": ["Weight must be between 0.0 and 1.0."]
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

Capabilities represent specific abilities linked to criteria.

### Endpoints

| Method   | Endpoint                              | Description               |
| -------- | ------------------------------------- | ------------------------- |
| `GET`    | `/api/v1/criteria/capability/`        | List all capabilities     |
| `POST`   | `/api/v1/criteria/capability/`        | Create a new capability   |
| `GET`    | `/api/v1/criteria/capability/{code}/` | Get a specific capability |
| `PATCH`  | `/api/v1/criteria/capability/{code}/` | Update a capability       |
| `DELETE` | `/api/v1/criteria/capability/{code}/` | Delete a capability       |

### Data Model

**Output Fields (GET):**

- `code` (string, read-only): Auto-generated code (e.g., "CAP-001")
- `name` (string): Unique name, max 50 chars
- `criterion` (object, read-only): Nested criterion with `code` and `name`
- `weight` (float): Value between 0.0 and 1.0
- `description` (string): Description text
- `maturity_level` (string): One of `LOW`, `MEDIUM`, `HIGH`
- `is_active` (boolean): Active status

**Input Fields (POST/PATCH):**

- `name` (string, **required on POST**): Unique name, max 50 chars
- `criterion_code` (string, **required on POST**): Code of an **active** criterion
- `weight` (float, optional): Default is `0.0`
- `description` (string, optional): Default is `""`
- `maturity_level` (string, optional): Default is `LOW`
- `is_active` (boolean, optional): Default is `true`

### Validation Rules

✅ **POST Validations:**

- `name` is **required** and must be **unique**
- `criterion_code` is **required** and must reference an **active** criterion
- `weight` must be between `0.0` and `1.0`
- `maturity_level` must be one of: `LOW`, `MEDIUM`, `HIGH`

⚙️ **PATCH Validations:**

- All fields are optional
- Criterion code must reference an active criterion if updating

### Request Examples

**Create Capability (POST)**

```json
POST /api/v1/criteria/capability/
{
  "name": "Data Validation",
  "criterion_code": "CRIT-001",
  "weight": 0.6,
  "description": "Ability to validate incoming data",
  "maturity_level": "MEDIUM",
  "is_active": true
}
```

**Update Capability (PATCH)**

```json
PATCH /api/v1/criteria/capability/CAP-001/
{
  "weight": 0.75,
  "maturity_level": "HIGH"
}
```

### Response Examples

**Success Response (200/201)**

```json
{
  "code": "CAP-001",
  "name": "Data Validation",
  "criterion": {
    "code": "CRIT-001",
    "name": "Data Quality"
  },
  "weight": 0.6,
  "description": "Ability to validate incoming data",
  "maturity_level": "MEDIUM",
  "is_active": true
}
```

**Validation Error (400)**

```json
{
  "name": ["A capability with this name already exists."],
  "criterion_code": [
    "The selected criterion is either inactive or does not exist."
  ]
}
```

**Delete Success (204)**

```json
{
  "message": "Capability deactivated successfully"
}
```

---

## Validation Rules

### Common Validations Across All Endpoints

| Field Type          | Validation                                         |
| ------------------- | -------------------------------------------------- |
| **Unique Fields**   | Names and codes must be unique across the system   |
| **Required Fields** | Cannot be null, empty, or omitted on POST requests |
| **Enum Fields**     | Must match one of the predefined choices exactly   |
| **Foreign Keys**    | Must reference existing and active records         |
| **Dates**           | Must be in `YYYY-MM-DD` format                     |
| **UUIDs**           | Must be valid UUID format                          |
| **Booleans**        | Must be `true` or `false`                          |
| **Floats**          | Must be valid numbers                              |

### Specific Validation Rules Summary

**Academic Terms:**

- Start date must be before end date
- Names are automatically lowercased
- Date ranges must not overlap with existing terms

**KPIs:**

- Name and code must be unique
- Frequency must be: `ANNUALLY`, `MONTHLY`, `WEEKLY`, or `SEMESTERLY`
- Capability codes must reference active capabilities
- Target values can be any float (including negative)

**Observations:**

- Academic term must exist
- Value must be a valid float
- KPI codes must exist if linking

**Criteria:**

- Weight must be between 0.0 and 1.0
- Maturity level must be: `LOW`, `MEDIUM`, or `HIGH`

**Capabilities:**

- Must link to an active criterion
- Weight must be between 0.0 and 1.0

---

## Response Formats

### HTTP Status Codes

| Code  | Meaning               | When Used                                                       |
| ----- | --------------------- | --------------------------------------------------------------- |
| `200` | OK                    | Successful GET, PATCH requests                                  |
| `201` | Created               | Successful POST requests                                        |
| `204` | No Content            | Successful DELETE requests (sometimes returns 200 with message) |
| `400` | Bad Request           | Validation errors, missing required fields                      |
| `404` | Not Found             | Resource does not exist                                         |
| `500` | Internal Server Error | Unexpected server errors                                        |

### Success Response Structures

**GET (Single Resource)**

```json
{
  "id": "uuid",
  "field1": "value1",
  "field2": "value2"
}
```

**GET (List)**

```json
[
  {
    "id": "uuid1",
    "field1": "value1"
  },
  {
    "id": "uuid2",
    "field1": "value2"
  }
]
```

**POST (Created)**

```json
{
  "status": "success",
  "message": "Resource 'CODE' created successfully",
  "data": {
    "id": "uuid",
    "field1": "value1"
  }
}
```

**DELETE (Success)**

```json
{
  "status": "success",
  "message": "Resource 'CODE' deleted successfully"
}
```

### Error Response Structures

**Validation Error (400)**

```json
{
  "field_name": ["Error message 1", "Error message 2"]
}
```

**Non-Field Error (400)**

```json
{
  "non_field_errors": ["Error message"]
}
```

**Not Found (404)**

```json
{
  "status": "error",
  "message": "Resource with code 'CODE' not found"
}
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

## Error Handling

### Best Practices for Error Handling

```javascript
// Example using axios
const handleApiCall = async (apiFunction) => {
  try {
    const response = await apiFunction();
    return response.data;
  } catch (error) {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;

      switch (status) {
        case 400:
          // Validation errors
          handleValidationErrors(data);
          break;
        case 404:
          // Resource not found
          showNotification("Resource not found", "error");
          break;
        case 500:
          // Server error
          showNotification("Server error occurred", "error");
          break;
        default:
          showNotification("An error occurred", "error");
      }
    } else if (error.request) {
      // Request made but no response
      showNotification("Network error - no response from server", "error");
    } else {
      // Request setup error
      showNotification("Request failed to send", "error");
    }
    throw error;
  }
};

// Handle validation errors
const handleValidationErrors = (errors) => {
  Object.keys(errors).forEach((field) => {
    const messages = Array.isArray(errors[field])
      ? errors[field].join(", ")
      : errors[field];

    // Display field-specific errors in your form
    setFieldError(field, messages);
  });
};
```

### Common Error Scenarios

**Validation Errors (400)**

- Missing required fields
- Invalid field formats
- Unique constraint violations
- Invalid enum values
- Foreign key violations

**Not Found Errors (404)**

- Attempting to GET/PATCH/DELETE a non-existent resource
- Using wrong identifier (code vs. id vs. name)

**Server Errors (500)**

- Calculation errors (division by zero, invalid formulas)
- Database connection issues
- Unexpected runtime errors

---

## Best Practices

### 1. API Client Setup

Create a centralized API client:

```javascript
// api/client.js
import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:8000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Add request interceptor for authentication (when implemented)
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Global error handling logic
    return Promise.reject(error);
  },
);

export default apiClient;
```

### 2. Service Layer Pattern

Organize API calls by resource:

```javascript
// services/kpiService.js
import apiClient from "../api/client";

export const kpiService = {
  // List all KPIs
  getAll: () => apiClient.get("/kpis/kpis/"),

  // Get single KPI
  getByCode: (code) => apiClient.get(`/kpis/kpis/${code}/`),

  // Create KPI
  create: (data) => apiClient.post("/kpis/kpis/", data),

  // Update KPI
  update: (code, data) => apiClient.patch(`/kpis/kpis/${code}/`, data),

  // Delete KPI
  delete: (code) => apiClient.delete(`/kpis/kpis/${code}/`),

  // Calculate KPI
  calculate: (code, academicTerm) =>
    apiClient.get(`/kpis/kpis/${code}/calculate/`, {
      params: { "academic-term": academicTerm },
    }),
};
```

### 3. Form Handling

Use proper validation before submission:

```javascript
// Example with React Hook Form
import { useForm } from "react-hook-form";

const KPIForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await kpiService.create(data);
      showNotification("KPI created successfully", "success");
    } catch (error) {
      // Error handling
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register("name", { required: "Name is required" })}
        placeholder="KPI Name"
      />
      {errors.name && <span>{errors.name.message}</span>}

      <select {...register("frequency")}>
        <option value="ANNUALLY">Annually</option>
        <option value="MONTHLY">Monthly</option>
        <option value="WEEKLY">Weekly</option>
        <option value="SEMESTERLY">Semesterly</option>
      </select>

      <button type="submit">Create KPI</button>
    </form>
  );
};
```

### 4. State Management

Use React Query or similar for caching:

```javascript
// Using React Query
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// Fetch KPIs
const useKPIs = () => {
  return useQuery({
    queryKey: ["kpis"],
    queryFn: async () => {
      const response = await kpiService.getAll();
      return response.data;
    },
  });
};

// Create KPI mutation
const useCreateKPI = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => kpiService.create(data),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["kpis"] });
    },
  });
};
```

### 5. URL Encoding

Always encode URL parameters:

```javascript
// Bad
const term = "fall 2024";
fetch(`/api/v1/kpis/academic-terms/${term}/`);

// Good
const term = "fall 2024";
fetch(`/api/v1/kpis/academic-terms/${encodeURIComponent(term)}/`);
```

### 6. Date Handling

Use consistent date formatting:

```javascript
import { format } from "date-fns";

// Format dates for API
const formatDateForAPI = (date) => {
  return format(new Date(date), "yyyy-MM-dd");
};

// Example
const academicTermData = {
  name: "Fall 2024",
  start_date: formatDateForAPI(new Date(2024, 8, 1)), // '2024-09-01'
  end_date: formatDateForAPI(new Date(2024, 11, 31)), // '2024-12-31'
};
```

### 7. Dropdown Population

Always fetch fresh data for dropdowns:

```javascript
// Example: Populate criterion dropdown for capability form
const CapabilityForm = () => {
  const [criteria, setCriteria] = useState([]);

  useEffect(() => {
    const fetchActiveCriteria = async () => {
      const response = await apiClient.get("/criteria/criterion/");
      const activeCriteria = response.data.filter((c) => c.is_active);
      setCriteria(activeCriteria);
    };

    fetchActiveCriteria();
  }, []);

  return (
    <select name="criterion_code">
      <option value="">Select Criterion</option>
      {criteria.map((c) => (
        <option key={c.code} value={c.code}>
          {c.name}
        </option>
      ))}
    </select>
  );
};
```

### 8. Optimistic Updates

Improve UX with optimistic updates:

```javascript
const useDeleteKPI = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (code) => kpiService.delete(code),
    onMutate: async (code) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["kpis"] });

      // Snapshot current value
      const previousKPIs = queryClient.getQueryData(["kpis"]);

      // Optimistically update
      queryClient.setQueryData(["kpis"], (old) =>
        old.filter((kpi) => kpi.code !== code),
      );

      return { previousKPIs };
    },
    onError: (err, code, context) => {
      // Rollback on error
      queryClient.setQueryData(["kpis"], context.previousKPIs);
    },
  });
};
```

---

## Quick Reference

### Typical Workflow

1. **Setup**: Create Academic Terms and Measurement Units
2. **Define**: Create Criteria and Capabilities
3. **Create KPIs**: Link to capabilities and set targets
4. **Record Data**: Create Observations linked to KPIs and terms
5. **Calculate**: Request KPI calculations for specific terms
6. **Analyze**: Display results and compare against targets

### Key Relationships

```mermaid
graph TD
    A[Academic Term] -->|referenced by| B[Observation]
    B -->|linked to| C[KPI]
    C -->|has one| D[Target]
    C -->|belongs to| E[Measurement Unit]
    C -->|linked to| F[Capability]
    F -->|belongs to| G[Criterion]
```

**Relationships Summary:**

- `KPI ↔ Target`: One-to-one (auto-created)
- `KPI ↔ Observations`: Many-to-many
- `KPI ↔ Capabilities`: Many-to-many
- `Observation ↔ Academic Term`: Many-to-one
- `KPI ↔ Measurement Unit`: Many-to-one
- `Capability ↔ Criterion`: Many-to-one

### Common Enums

**Frequency:**

- `ANNUALLY`
- `MONTHLY`
- `WEEKLY`
- `SEMESTERLY`

**Maturity Level:**

- `LOW`
- `MEDIUM`
- `HIGH`

### Identifier Types by Resource

| Resource         | Identifier Type | Example          | Used In URLs |
| ---------------- | --------------- | ---------------- | ------------ |
| Academic Term    | `name` (string) | `"fall 2024"`    | ✅           |
| Measurement Unit | `id` (UUID)     | `"a1b2c3d4-..."` | ✅           |
| KPI              | `code` (string) | `"KPI-001"`      | ✅           |
| Observation      | `id` (UUID)     | `"a1b2c3d4-..."` | ✅           |
| Criterion        | `code` (string) | `"CRIT-001"`     | ✅           |
| Capability       | `code` (string) | `"CAP-001"`      | ✅           |

### Auto-Generated Fields

**Auto-generated on POST (if not provided):**

- KPI `code` → `"KPI-001"`, `"KPI-002"`, etc.
- Criterion `code` → `"CRIT-001"`, `"CRIT-002"`, etc.
- Capability `code` → `"CAP-001"`, `"CAP-002"`, etc.
- KPI `target` → `{ target_value: 0.0, tolerance_low: 0.0, tolerance_high: 0.0 }`

### PATCH vs POST Behavior

**POST (Create):**

- All required fields must be provided
- Optional fields use default values if omitted
- Returns `201 Created`

**PATCH (Update):**

- All fields are optional
- Only provided fields are updated
- Omitted fields retain current values
- Returns `200 OK`

---

## Additional Tips

### 🔧 Testing Your Integration

1. **Use Swagger UI**: Navigate to `http://localhost:8000/` to test endpoints interactively
2. **Check Schema**: Download OpenAPI schema from `http://localhost:8000/api/schema/`

### 📝 Naming Conventions

- Use descriptive names for KPIs, criteria, and capabilities
- Academic term names are automatically lowercased
- Codes are auto-generated but can be customized

### ⚡ Performance Tips

- Cache frequently accessed data (measurement units, active criteria)
- Use query parameters efficiently
- Implement pagination if lists become large
- Use React Query or SWR for automatic cache management

### 🔒 Data Integrity

- Always validate dates on the frontend before submission
- Check for active status before linking (criteria, capabilities)
- Handle cascading deletes carefully (criteria deletion removes capabilities)
- Verify academic terms exist before creating observations

### 🎨 UX Recommendations

- Show loading states during API calls
- Display validation errors near form fields
- Confirm before deleting resources
- Show success/error notifications
- Disable submit buttons during processing
- Implement optimistic updates for better perceived performance

---

## Support and Resources

- **Swagger Documentation**: `http://localhost:8000/`
- **OpenAPI Schema**: `http://localhost:8000/api/schema/`
- **Existing Documentation**:
  - `/backend/FRONTEND_INTEGRATION_GUIDE_CRITERIA.md` - Criteria \u0026 Capabilities
  - `/backend/kpis/README.md` - KPI App Documentation

---

**Last Updated**: 2026-02-12  
**API Version**: v1
