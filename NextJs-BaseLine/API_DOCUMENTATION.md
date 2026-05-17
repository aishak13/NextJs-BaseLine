# API Documentation - NextJS Study Platform

##  **API Endpoints Overview**

This platform includes working API endpoints to demonstrate Next.js API functionality. All endpoints are built using the App Router approach with TypeScript.

##  **Base URL**
```
http://localhost:3000/api
```

---

##  **API Endpoints**

### 1. **Hello API** - Basic API Demo

#### **Endpoint**: `/api/hello`
**Purpose**: Demonstrates basic API route functionality with GET and POST methods.

#### **GET Request**
```http
GET /api/hello
```

**Response**:
```json
{
  "message": "Hello from Next.js API!",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "method": "GET",
  "success": true
}
```

**Status Codes**:
- `200` - Success

#### **POST Request**
```http
POST /api/hello
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response**:
```json
{
  "message": "Data received successfully!",
  "receivedData": {
    "name": "John Doe",
    "email": "john@example.com"
  },
  "timestamp": "2024-01-01T12:00:00.000Z",
  "method": "POST",
  "success": true
}
```

**Status Codes**:
- `201` - Created successfully
- `400` - Invalid JSON data

---

### 2. **Users API** - Dynamic API Demo

#### **Endpoint**: `/api/users/[id]`
**Purpose**: Demonstrates dynamic API routes with CRUD operations.

#### **GET Request** - Fetch User
```http
GET /api/users/123
```

**Response**:
```json
{
  "id": "123",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "admin",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "method": "GET"
}
```

**Status Codes**:
- `200` - User found
- `404` - User not found

#### **PUT Request** - Update User
```http
PUT /api/users/123
Content-Type: application/json

{
  "name": "John Updated",
  "email": "john.updated@example.com"
}
```

**Response**:
```json
{
  "id": "123",
  "name": "John Updated",
  "email": "john.updated@example.com",
  "role": "admin",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "method": "PUT",
  "message": "User updated successfully"
}
```

**Status Codes**:
- `200` - User updated successfully
- `400` - Invalid JSON data
- `404` - User not found

#### **DELETE Request** - Delete User
```http
DELETE /api/users/123
```

**Response**:
```json
{
  "message": "User deleted successfully",
  "deletedUser": {
    "id": "123",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "admin"
  },
  "timestamp": "2024-01-01T12:00:00.000Z",
  "method": "DELETE"
}
```

**Status Codes**:
- `200` - User deleted successfully
- `404` - User not found

---

##  **Mock Data**

### **Available Users**
The API includes the following mock users for testing:

| ID  | Name        | Email                | Role  |
|-----|-------------|----------------------|-------|
| 123 | John Doe    | john@example.com     | admin |
| 456 | Jane Smith  | jane@example.com     | user  |
| 789 | Bob Johnson | bob@example.com      | user  |

---

##  **Testing the APIs**

### **Using the Interactive Demos**

1. **Navigate to API Topics**:
   - Go to `/topics/api-backend/api-routes`
   - Click "Test API" button to test the Hello endpoint

2. **Test Dynamic APIs**:
   - Go to `/topics/api-backend/dynamic-api-routes`
   - Enter different user IDs (123, 456, 789)
   - Click "Test" to see responses

### **Using cURL**

#### **Test Hello API**:
```bash
# GET request
curl http://localhost:3000/api/hello

# POST request
curl -X POST http://localhost:3000/api/hello \
  -H "Content-Type: application/json" \
  -d '{"name": "Test User", "email": "test@example.com"}'
```

#### **Test Users API**:
```bash
# GET user
curl http://localhost:3000/api/users/123

# UPDATE user
curl -X PUT http://localhost:3000/api/users/123 \
  -H "Content-Type: application/json" \
  -d '{"name": "Updated Name"}'

# DELETE user
curl -X DELETE http://localhost:3000/api/users/123
```

### **Using JavaScript/Fetch**

```javascript
// Test Hello API
const response = await fetch('/api/hello');
const data = await response.json();
console.log(data);

// Test Users API
const userResponse = await fetch('/api/users/123');
const userData = await userResponse.json();
console.log(userData);
```

---

##  **API Implementation Details**

### **File Structure**
```
app/api/
├── hello/
│   └── route.ts          # Basic API endpoint
└── users/
    └── [id]/
        └── route.ts      # Dynamic API endpoint
```

### **Key Features**

1. **TypeScript Support**: Full type safety
2. **Error Handling**: Proper HTTP status codes
3. **Request Validation**: JSON parsing with error handling
4. **Response Formatting**: Consistent JSON responses
5. **Mock Data**: Realistic test data
6. **CORS Support**: Ready for frontend integration

### **HTTP Methods Supported**

| Endpoint | GET | POST | PUT | DELETE |
|----------|-----|------|-----|--------|
| `/api/hello` | ✅ | ✅ | ❌ | ❌ |
| `/api/users/[id]` | ✅ | ❌ | ✅ | ✅ |

---

##  **Learning Objectives**

These APIs demonstrate:

1. **Basic API Routes**: Simple GET/POST endpoints
2. **Dynamic Routes**: Parameter-based endpoints
3. **HTTP Methods**: Different request types
4. **Error Handling**: Proper status codes
5. **Request/Response**: Data flow patterns
6. **TypeScript**: Type-safe API development
7. **Mock Data**: Testing without databases

---

##  **Next Steps**

To extend these APIs:

1. **Add Database**: Connect to PostgreSQL/MongoDB
2. **Authentication**: Add JWT or session-based auth
3. **Validation**: Use libraries like Zod or Joi
4. **Rate Limiting**: Implement request throttling
5. **Logging**: Add request/response logging
6. **Testing**: Add unit and integration tests

This API documentation provides a complete reference for understanding and testing the Next.js API functionality in the study platform.

