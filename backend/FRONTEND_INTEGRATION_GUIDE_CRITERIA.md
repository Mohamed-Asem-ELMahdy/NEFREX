# Frontend Integration Guide - Criteria & Capabilities API

## Base URL
All endpoints are prefixed with: `/criteria/`

---

## 1. Criterion Endpoints

### 1.1 List All Criterions
**GET** `/criteria/criterion/`

**Description:** Retrieve all criterions in the system.

**Response (200 OK):**
```json
[
  {
    "code": "CRIT-001",
    "name": "Data Quality",
    "weight": 0.75,
    "description": "Measures the quality of data collection and validation",
    "maturity_level": "HIGH",
    "is_active": true,
    "capability_count": 3
  }
]
```

**Fields:**
- `code`: Auto-generated unique code (e.g., "CRIT-001")
- `name`: Criterion name (unique, max 50 chars)
- `weight`: Decimal between 0.0 and 1.0
- `description`: Optional text description
- `maturity_level`: One of: "LOW", "MEDIUM", "HIGH"
- `is_active`: Boolean flag
- `capability_count`: Number of capabilities linked to this criterion

---

### 1.2 Create a Criterion
**POST** `/criteria/criterion/`

**Request Body:**
```json
{
  "name": "Data Quality",
  "weight": 0.75,
  "description": "Measures the quality of data collection and validation",
  "maturity_level": "HIGH",
  "is_active": true
}
```

**Required Fields:**
- `name` (string, max 50 chars, unique)

**Optional Fields:**
- `code` (string, max 100 chars) - Auto-generated if not provided
- `weight` (float, 0.0-1.0) - Defaults to 0.0
- `description` (string) - Defaults to ""
- `maturity_level` (enum: "LOW", "MEDIUM", "HIGH") - Defaults to "LOW"
- `is_active` (boolean) - Defaults to true

**Response (201 Created):**
```json
{
  "code": "CRIT-001",
  "name": "Data Quality",
  "weight": 0.75,
  "description": "Measures the quality of data collection and validation",
  "maturity_level": "HIGH",
  "is_active": true,
  "capability_count": 0
}
```

**Error Response (400 Bad Request):**
```json
{
  "name": ["A criterion with this name already exists."],
  "weight": ["Weight must be between 0.0 and 1.0."]
}
```

---

### 1.3 Get Criterion by Code
**GET** `/criteria/criterion/{criterion_code}/`

**Example:** `/criteria/criterion/CRIT-001/`

**Response (200 OK):**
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

**Error Response (404 Not Found):**
```json
{
  "detail": "Criterion not found"
}
```

---

### 1.4 Update Criterion
**PATCH** `/criteria/criterion/{criterion_code}/`

**Request Body (all fields optional):**
```json
{
  "name": "Updated Data Quality",
  "weight": 0.85,
  "description": "Updated description",
  "maturity_level": "MEDIUM",
  "is_active": false
}
```

**Response (200 OK):**
```json
{
  "code": "CRIT-001",
  "name": "Updated Data Quality",
  "weight": 0.85,
  "description": "Updated description",
  "maturity_level": "MEDIUM",
  "is_active": false,
  "capability_count": 3
}
```

**Error Responses:**
- `404 Not Found`: Criterion not found
- `400 Bad Request`: Validation errors

---

### 1.5 Delete Criterion
**DELETE** `/criteria/criterion/{criterion_code}/`

**Response (204 No Content):**
```json
{
  "details": "Criterion Deleted Successfully"
}
```

**Error Response (404 Not Found):**
```json
{
  "detail": "Criterion not found"
}
```

**Note:** Deleting a criterion will CASCADE delete all associated capabilities.

---

## 2. Capability Endpoints

### 2.1 List All Capabilities
**GET** `/criteria/capability/`

**Description:** Retrieve all capabilities in the system with their linked criterion details.

**Response (200 OK):**
```json
[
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
]
```

**Fields:**
- `code`: Auto-generated unique code (e.g., "CAP-001")
- `name`: Capability name (unique, max 50 chars)
- `criterion`: Nested object with criterion code and name
- `weight`: Decimal between 0.0 and 1.0
- `description`: Optional text description
- `maturity_level`: One of: "LOW", "MEDIUM", "HIGH"
- `is_active`: Boolean flag

---

### 2.2 Create a Capability
**POST** `/criteria/capability/`

**Request Body:**
```json
{
  "name": "Data Validation",
  "criterion_code": "CRIT-001",
  "weight": 0.6,
  "description": "Ability to validate incoming data",
  "maturity_level": "MEDIUM",
  "is_active": true
}
```

**Required Fields:**
- `name` (string, max 50 chars, unique)
- `criterion_code` (string) - Must be the code of an ACTIVE criterion

**Optional Fields:**
- `code` (string, max 100 chars) - Auto-generated if not provided
- `weight` (float, 0.0-1.0) - Defaults to 0.0
- `description` (string) - Defaults to ""
- `maturity_level` (enum: "LOW", "MEDIUM", "HIGH") - Defaults to "LOW"
- `is_active` (boolean) - Defaults to true

**Response (201 Created):**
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

**Error Response (400 Bad Request):**
```json
{
  "name": ["A capability with this name already exists."],
  "weight": ["Weight must be between 0.0 and 1.0."],
  "criterion_code": ["The selected criterion is either inactive or does not exist."]
}
```

---

### 2.3 Get Capability by Code
**GET** `/criteria/capability/{code}/`

**Example:** `/criteria/capability/CAP-001/`

**Response (200 OK):**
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

**Error Response (404 Not Found):**
```json
{
  "detail": "Capability CAP-001 not found."
}
```

---

### 2.4 Update Capability
**PATCH** `/criteria/capability/{code}/`

**Request Body (all fields optional):**
```json
{
  "name": "Updated Data Validation",
  "criterion_code": "CRIT-002",
  "weight": 0.75,
  "description": "Updated description",
  "maturity_level": "HIGH",
  "is_active": false
}
```

**Response (200 OK):**
```json
{
  "code": "CAP-001",
  "name": "Updated Data Validation",
  "criterion": {
    "code": "CRIT-002",
    "name": "Security"
  },
  "weight": 0.75,
  "description": "Updated description",
  "maturity_level": "HIGH",
  "is_active": false
}
```

**Error Responses:**
- `404 Not Found`: Capability not found
- `400 Bad Request`: Validation errors

---

### 2.5 Delete Capability
**DELETE** `/criteria/capability/{code}/`

**Response (204 No Content):**
```json
{
  "message": "Capability deactivated successfully"
}
```

**Error Response (404 Not Found):**
```json
{
  "detail": "Capability CAP-001 not found."
}
```

---

## 3. Common Concepts

### Maturity Levels
All criterions and capabilities have a maturity level:
- `"LOW"` - Initial/basic level
- `"MEDIUM"` - Intermediate level
- `"HIGH"` - Advanced/mature level

### Weights
Both criterions and capabilities have weights (0.0 to 1.0) that represent their importance or contribution to the overall assessment.

### Auto-Generated Codes
- Criterion codes are auto-generated with prefix "CRIT" (e.g., "CRIT-001")
- Capability codes are auto-generated with prefix "CAP" (e.g., "CAP-001")
- You can optionally provide custom codes when creating entities

### Relationships
- A Capability MUST belong to a Criterion (via `criterion_code`)
- A Capability can only link to ACTIVE criterions
- Deleting a Criterion will CASCADE delete all its capabilities
- The criterion detail endpoint shows `capability_count` for how many capabilities are linked

---

## 4. Frontend Implementation Tips

### Creating a Criterion Form
```javascript
// Example: Create Criterion
const createCriterion = async (data) => {
  const response = await fetch('/criteria/criterion/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: data.name,
      weight: data.weight || 0.0,
      description: data.description || '',
      maturity_level: data.maturityLevel || 'LOW',
      is_active: data.isActive !== undefined ? data.isActive : true
    })
  });
  return response.json();
};
```

### Creating a Capability Form
```javascript
// Example: Create Capability
const createCapability = async (data) => {
  const response = await fetch('/criteria/capability/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: data.name,
      criterion_code: data.criterionCode, // Must be code of an active criterion
      weight: data.weight || 0.0,
      description: data.description || '',
      maturity_level: data.maturityLevel || 'LOW',
      is_active: data.isActive !== undefined ? data.isActive : true
    })
  });
  return response.json();
};
```

### Dropdown for Criterion Selection
When creating a capability, fetch active criterions for the dropdown:
```javascript
// Get all active criterions for dropdown
const getActiveCriterions = async () => {
  const response = await fetch('/criteria/criterion/');
  const criterions = await response.json();
  return criterions.filter(c => c.is_active);
};
```

### Error Handling
```javascript
const handleApiCall = async (apiFunction) => {
  try {
    const response = await apiFunction();
    if (response.ok) {
      return await response.json();
    } else if (response.status === 400) {
      const errors = await response.json();
      // Display validation errors to user
      displayErrors(errors);
    } else if (response.status === 404) {
      // Handle not found
      showNotification('Resource not found');
    }
  } catch (error) {
    // Handle network errors
    showNotification('Network error occurred');
  }
};
```

---

## 5. Testing Checklist

- [ ] List all criterions
- [ ] Create a new criterion with all fields
- [ ] Create a criterion with only required fields (name)
- [ ] Update a criterion
- [ ] Delete a criterion
- [ ] Try creating criterion with duplicate name (should fail)
- [ ] Try creating criterion with weight > 1.0 (should fail)
- [ ] List all capabilities
- [ ] Create a capability linked to an active criterion
- [ ] Create capability with only required fields (name, criterion_code)
- [ ] Update a capability
- [ ] Delete a capability
- [ ] Try creating capability with invalid criterion_code (should fail)
- [ ] Try creating capability linked to inactive criterion (should fail)
- [ ] Verify capability_count updates when adding/removing capabilities
- [ ] Test cascading delete (delete criterion, verify capabilities are deleted)

---

## 6. Notes

- All endpoints return JSON responses
- Standard HTTP status codes are used (200, 201, 204, 400, 404)
- Validation errors return 400 with detailed field-level error messages
- PATCH endpoints support partial updates (only send fields you want to change)
- The `code` field is used for retrieving, updating, and deleting resources
- Use the `criterion_code` field when linking capabilities to criterions
