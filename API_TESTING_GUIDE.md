# Event API - Postman/Thunder Client Collection

## Base URL
```
http://localhost:3000/api/v3/app
```

---

## 1️⃣ CREATE Event

**Method:** `POST`  
**Endpoint:** `/events`  
**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "React Workshop 2024",
  "tagline": "Learn Modern React",
  "schedule": {
    "date": "15/03/24",
    "time": {
      "from": "10:00",
      "to": "16:00"
    }
  },
  "description": "A comprehensive workshop on React Hooks, Context, and Performance optimization",
  "files": {
    "image": "https://example.com/workshop-cover.jpg"
  },
  "moderator": "John Doe",
  "category": "Technology",
  "sub_category": "Web Development",
  "rigor_rank": 7,
  "attendees": ["user123", "user456", "user789"]
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "_id": "6954e8c7f1a2b3c4d5e6f7g8",
    "type": "event",
    "uid": "18",
    "name": "React Workshop 2024",
    "tagline": "Learn Modern React",
    "schedule": {
      "date": "15/03/24",
      "time": {
        "from": "10:00",
        "to": "16:00"
      }
    },
    "description": "A comprehensive workshop on React Hooks, Context, and Performance optimization",
    "files": {
      "image": "https://example.com/workshop-cover.jpg"
    },
    "moderator": "John Doe",
    "category": "Technology",
    "sub_category": "Web Development",
    "rigor_rank": 7,
    "attendees": ["user123", "user456", "user789"],
    "createdAt": "2024-03-15T08:00:00.000Z",
    "updatedAt": "2024-03-15T08:00:00.000Z"
  }
}
```

---

## 2️⃣ GET Event by ID

**Method:** `GET`  
**Endpoint:** `/events?id={event_id}`  
**Query Parameters:**
- `id` (required): MongoDB ObjectId

**Example:**
```
GET /events?id=6954e8c7f1a2b3c4d5e6f7g8
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "6954e8c7f1a2b3c4d5e6f7g8",
    "type": "event",
    "name": "React Workshop 2024",
    "tagline": "Learn Modern React",
    "schedule": {
      "date": "15/03/24",
      "time": {
        "from": "10:00",
        "to": "16:00"
      }
    },
    "moderator": "John Doe",
    "category": "Technology",
    "createdAt": "2024-03-15T08:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": {
    "message": "Event not found"
  }
}
```

**Error Response (400 - Invalid ID):**
```json
{
  "success": false,
  "error": {
    "message": "Invalid Event ID format"
  }
}
```

---

## 3️⃣ GET Events (Paginated)

**Method:** `GET`  
**Endpoint:** `/events?type=latest&limit={limit}&page={page}`  
**Query Parameters:**
- `type` (optional): Filter type (default: "latest")
- `limit` (optional): Results per page (default: 5)
- `page` (optional): Page number (default: 1)

**Examples:**
```
GET /events?type=latest&limit=5&page=1
GET /events?type=latest&limit=10&page=2
GET /events?limit=20
```

**Expected Response (200):**
```json
{
  "success": true,
  "data": {
    "events": [
      {
        "_id": "6954e8c7f1a2b3c4d5e6f7g8",
        "name": "React Workshop 2024",
        "tagline": "Learn Modern React",
        "schedule": {
          "date": "15/03/24",
          "time": {
            "from": "10:00",
            "to": "16:00"
          }
        },
        "category": "Technology",
        "rigor_rank": 7,
        "createdAt": "2024-03-15T08:00:00.000Z"
      },
      {
        "_id": "6954e9d8a2b3c4d5e6f7g8h9",
        "name": "NodeBB Meetup",
        "tagline": "Community Gathering",
        "schedule": {
          "date": "20/03/24",
          "time": {
            "from": "18:00",
            "to": "21:00"
          }
        },
        "category": "Events",
        "rigor_rank": 5,
        "createdAt": "2024-03-16T10:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 5,
      "total": 12,
      "pages": 3
    }
  }
}
```

---

## 4️⃣ UPDATE Event

**Method:** `PUT`  
**Endpoint:** `/events/:id`  
**Headers:**
```
Content-Type: application/json
```

**URL Example:**
```
PUT /events/6954e8c7f1a2b3c4d5e6f7g8
```

### Full Update Example
**Request Body:**
```json
{
  "name": "Advanced React Workshop 2024",
  "tagline": "Deep Dive into React",
  "schedule": {
    "date": "15/03/24",
    "time": {
      "from": "09:00",
      "to": "17:00"
    }
  },
  "description": "Updated: Now includes advanced performance patterns",
  "rigor_rank": 9,
  "attendees": ["user123", "user456", "user789", "user999"]
}
```

### Partial Update Example
**Request Body:**
```json
{
  "name": "React Workshop 2024 - SOLD OUT",
  "rigor_rank": 10
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Event updated successfully",
  "data": {
    "_id": "6954e8c7f1a2b3c4d5e6f7g8",
    "name": "React Workshop 2024 - SOLD OUT",
    "rigor_rank": 10,
    "updatedAt": "2024-03-16T12:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": {
    "message": "Event not found"
  }
}
```

---

## 5️⃣ DELETE Event

**Method:** `DELETE`  
**Endpoint:** `/events/:id`

**URL Example:**
```
DELETE /events/6954e8c7f1a2b3c4d5e6f7g8
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Event deleted successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": {
    "message": "Event not found"
  }
}
```

**Error Response (400 - Invalid ID):**
```json
{
  "success": false,
  "error": {
    "message": "Invalid Event ID format"
  }
}
```

---

## 📋 Complete Test Sequence

### Step-by-Step Testing Flow

1. **Create Event #1**
   ```
   POST /events
   Body: { "name": "Event 1", ... }
   → Save returned _id
   ```

2. **Create Event #2**
   ```
   POST /events
   Body: { "name": "Event 2", ... }
   → Save returned _id
   ```

3. **Get All Events**
   ```
   GET /events?type=latest&limit=10&page=1
   → Should show 2 events
   ```

4. **Get Event by ID**
   ```
   GET /events?id={saved_id_from_step_1}
   → Should return Event #1
   ```

5. **Update Event**
   ```
   PUT /events/{saved_id_from_step_1}
   Body: { "rigor_rank": 10 }
   → Should update successfully
   ```

6. **Verify Update**
   ```
   GET /events?id={saved_id_from_step_1}
   → rigor_rank should be 10
   ```

7. **Delete Event**
   ```
   DELETE /events/{saved_id_from_step_2}
   → Should delete successfully
   ```

8. **Verify Deletion**
   ```
   GET /events?type=latest&limit=10&page=1
   → Should show only 1 event now
   ```

9. **Try to Get Deleted Event**
   ```
   GET /events?id={saved_id_from_step_2}
   → Should return 404 Not Found
   ```

---

## 🧪 cURL Examples

### Create Event
```bash
curl -X POST http://localhost:3000/api/v3/app/events \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tech Meetup",
    "tagline": "Monthly Gathering",
    "schedule": {
      "date": "31/01/24",
      "time": { "from": "18:00", "to": "21:00" }
    },
    "category": "Events"
  }'
```

### Get Event by ID
```bash
curl http://localhost:3000/api/v3/app/events?id=6954e8c7f1a2b3c4d5e6f7g8
```

### Get Events (Paginated)
```bash
curl "http://localhost:3000/api/v3/app/events?type=latest&limit=5&page=1"
```

### Update Event
```bash
curl -X PUT http://localhost:3000/api/v3/app/events/6954e8c7f1a2b3c4d5e6f7g8 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Event Name",
    "rigor_rank": 9
  }'
```

### Delete Event
```bash
curl -X DELETE http://localhost:3000/api/v3/app/events/6954e8c7f1a2b3c4d5e6f7g8
```

---

## 🔍 Error Scenarios to Test

1. **Invalid ObjectId Format**
   ```
   GET /events?id=invalid-id-format
   → 400 Bad Request
   ```

2. **Missing Required Field (name)**
   ```
   POST /events
   Body: { "tagline": "No name provided" }
   → 400 Bad Request
   ```

3. **Non-existent Event**
   ```
   GET /events?id=507f1f77bcf86cd799439011
   → 404 Not Found
   ```

4. **Update Non-existent Event**
   ```
   PUT /events/507f1f77bcf86cd799439011
   → 404 Not Found
   ```

5. **Delete Non-existent Event**
   ```
   DELETE /events/507f1f77bcf86cd799439011
   → 404 Not Found
   ```

---

## 📊 Response Status Codes

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST (resource created) |
| 400 | Bad Request | Invalid request data, missing required fields |
| 404 | Not Found | Resource doesn't exist |
| 500 | Internal Server Error | Server-side errors |

---

## 💡 Tips

- Always save the `_id` returned from POST requests for subsequent operations
- Use proper ObjectId format (24 hex characters)
- Pagination starts at page 1, not 0
- PUT supports partial updates - only send fields you want to change
- The `updatedAt` field is automatically updated on PUT operations
- Query parameters are case-sensitive
