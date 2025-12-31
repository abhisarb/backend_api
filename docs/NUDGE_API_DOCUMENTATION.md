# Nudge API Documentation

> Comprehensive API documentation for the Nudge creation and management system

## 📋 Table of Contents
- [Overview](#overview)
- [Wireframe Analysis](#wireframe-analysis)
- [Object Data Model](#object-data-model)
- [API Endpoints](#api-endpoints)
- [Request/Response Examples](#requestresponse-examples)
- [Error Handling](#error-handling)

---

## Overview

The Nudge API allows users to create, retrieve, update, and delete nudges for events and articles. A nudge is a notification/reminder that users can schedule to be sent at specific times with customizable content including images, descriptions, and invitations.

### Base URL
```
/api/v3/app
```

### Technology Stack
- **Database**: MongoDB (native driver, schema-less)
- **Identifier**: MongoDB ObjectId (`_id`)
- **Framework**: Express.js
- **Data Model**: Flexible, no fixed schema

---

## Wireframe Analysis

Based on the provided wireframe, the Nudge creation flow consists of:

### User Flow
1. **Select Nudge Type**: User chooses to create a nudge for "Events" or other categories
2. **Tag Selection**: User tags an article or event
3. **Title Input**: Enter nudge title (60 character max)
4. **Image Upload**: Upload a cover image for the nudge
5. **Schedule**: Set date and time for when the nudge should be sent
6. **Description**: Add detailed description of the nudge
7. **Preview**: Preview the nudge before publishing
8. **Publish**: Finalize and publish the nudge

### UI Components
- Dropdown for type selection (Events, Articles, etc.)
- Search/tag input field
- Title input (character-limited)
- Image upload button with preview
- Date picker (dd/mm/yy format)
- Time picker (hh:mm to hh:mm format)
- Rich text area for description
- Preview button
- Publish button

### Display Elements
When viewing a nudge (minimized or in feed):
- Icon representation
- One-line invitation text
- Associated event/article information

---

## Object Data Model

### Nudge Object Structure

The Nudge follows a flexible, schema-less data model consistent with NodeBB's architecture:

```javascript
{
  "_id": ObjectId,                    // MongoDB ObjectId (unique identifier)
  "type": "nudge",                    // Type identifier
  "uid": String,                      // User ID who created the nudge
  "name": String,                     // Nudge title (max 60 characters)
  "tagline": String,                  // Associated event/article tag
  "schedule": {
    "date": String,                   // Scheduled date (dd/mm/yy)
    "time": {
      "from": String,                 // Start time (hh:mm)
      "to": String                    // End time (hh:mm) - optional
    }
  },
  "description": String,              // Detailed description of the nudge
  "files": {
    "image": String                   // Cover image URL/path
  },
  "moderator": String,                // Moderator/creator name
  "category": String,                 // Main category (e.g., "Events", "Articles")
  "sub_category": String,             // Sub-category if applicable
  "rigor_rank": Number,               // Priority/importance level
  "attendees": Array,                 // Array of user IDs who should receive
  "icon": String,                     // Icon identifier for minimized view
  "invitation": String,               // One-line invitation text
  "status": String,                   // "draft", "scheduled", "published", "sent"
  "createdAt": Date,                  // Auto-generated creation timestamp
  "updatedAt": Date,                  // Auto-updated modification timestamp
  "publishedAt": Date                 // Publishing timestamp (optional)
}
```

### Field Descriptions

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | ObjectId | Auto | MongoDB unique identifier |
| `type` | String | Yes | Always "nudge" for nudge objects |
| `uid` | String | Yes | ID of user creating the nudge |
| `name` | String | Yes | Nudge title (max 60 chars) |
| `tagline` | String | Yes | Associated event/article identifier |
| `schedule.date` | String | Yes | Scheduled date in dd/mm/yy format |
| `schedule.time.from` | String | Yes | Start time in hh:mm format |
| `schedule.time.to` | String | No | End time (optional) |
| `description` | String | Yes | Detailed description |
| `files.image` | String | No | Cover image URL |
| `moderator` | String | No | Creator/moderator name |
| `category` | String | Yes | Main category |
| `sub_category` | String | No | Sub-category |
| `rigor_rank` | Number | No | Priority level (1-10) |
| `attendees` | Array | No | Target user IDs |
| `icon` | String | No | Icon for minimized display |
| `invitation` | String | No | One-line invitation text |
| `status` | String | Yes | Current status |
| `createdAt` | Date | Auto | Creation timestamp |
| `updatedAt` | Date | Auto | Last update timestamp |
| `publishedAt` | Date | Auto | Publication timestamp |

---

## API Endpoints

### 1. Get Nudge by ID

Retrieve a single nudge by its unique MongoDB ObjectId.

**Endpoint:** `GET /api/v3/app/nudges?id={nudge_id}`

**Query Parameters:**
- `id` (string, required): MongoDB ObjectId of the nudge

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "type": "nudge",
    "name": "Workshop Reminder",
    "tagline": "React Workshop 2024",
    "schedule": {
      "date": "15/03/24",
      "time": {
        "from": "10:00",
        "to": "16:00"
      }
    },
    "description": "Don't forget to attend the React workshop tomorrow!",
    "category": "Events",
    "status": "scheduled",
    "createdAt": "2024-01-15T08:00:00.000Z",
    "updatedAt": "2024-01-15T08:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": {
    "message": "Nudge not found"
  }
}
```

---

### 2. Get Nudges (Paginated)

Retrieve a list of nudges with pagination support.

**Endpoint:** `GET /api/v3/app/nudges?type=latest&limit={limit}&page={page}`

**Query Parameters:**
- `type` (string, optional): Filter type (default: "latest")
- `limit` (number, optional): Results per page (default: 5)
- `page` (number, optional): Page number (default: 1)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "nudges": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Workshop Reminder",
        "tagline": "React Workshop",
        "schedule": {
          "date": "15/03/24",
          "time": { "from": "10:00", "to": "16:00" }
        },
        "status": "scheduled",
        "createdAt": "2024-01-15T08:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 5,
      "total": 25,
      "pages": 5
    }
  }
}
```

---

### 3. Create Nudge

Create a new nudge with flexible data fields.

**Endpoint:** `POST /api/v3/app/nudges`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "uid": "user123",
  "name": "Workshop Reminder",
  "tagline": "React Advanced Workshop",
  "schedule": {
    "date": "15/03/24",
    "time": {
      "from": "10:00",
      "to": "16:00"
    }
  },
  "description": "Join us for an advanced React workshop covering hooks, context, and performance optimization.",
  "files": {
    "image": "https://example.com/workshop-cover.jpg"
  },
  "moderator": "Jane Doe",
  "category": "Events",
  "sub_category": "Technology",
  "rigor_rank": 7,
  "attendees": ["user456", "user789"],
  "icon": "bell",
  "invitation": "Don't miss this exclusive React workshop!",
  "status": "draft"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Nudge created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "type": "nudge",
    "uid": "user123",
    "name": "Workshop Reminder",
    "tagline": "React Advanced Workshop",
    "schedule": {
      "date": "15/03/24",
      "time": {
        "from": "10:00",
        "to": "16:00"
      }
    },
    "description": "Join us for an advanced React workshop...",
    "files": {
      "image": "https://example.com/workshop-cover.jpg"
    },
    "moderator": "Jane Doe",
    "category": "Events",
    "sub_category": "Technology",
    "rigor_rank": 7,
    "attendees": ["user456", "user789"],
    "icon": "bell",
    "invitation": "Don't miss this exclusive React workshop!",
    "status": "draft",
    "createdAt": "2024-01-15T08:00:00.000Z",
    "updatedAt": "2024-01-15T08:00:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": {
    "message": "Nudge name is required"
  }
}
```

---

### 4. Update Nudge

Update an existing nudge. Supports partial updates (only send fields to update).

**Endpoint:** `PUT /api/v3/app/nudges/:id`

**URL Parameters:**
- `id` (string, required): MongoDB ObjectId of the nudge

**Request Headers:**
```
Content-Type: application/json
```

**Request Body (Partial Update Example):**
```json
{
  "name": "Updated Workshop Title",
  "status": "published",
  "rigor_rank": 9
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Nudge updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Updated Workshop Title",
    "status": "published",
    "rigor_rank": 9,
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": {
    "message": "Nudge not found"
  }
}
```

---

### 5. Delete Nudge

Delete a nudge by its unique ID.

**Endpoint:** `DELETE /api/v3/app/nudges/:id`

**URL Parameters:**
- `id` (string, required): MongoDB ObjectId of the nudge

**Success Response (200):**
```json
{
  "success": true,
  "message": "Nudge deleted successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "error": {
    "message": "Nudge not found"
  }
}
```

---

## Request/Response Examples

### Example 1: Creating a Nudge for an Upcoming Event

**Request:**
```bash
POST /api/v3/app/nudges
Content-Type: application/json

{
  "uid": "18",
  "name": "Tech Meetup Tonight!",
  "tagline": "Monthly Tech Meetup January",
  "schedule": {
    "date": "31/01/24",
    "time": {
      "from": "18:00",
      "to": "21:00"
    }
  },
  "description": "Join fellow developers for networking and tech talks.",
  "category": "Events",
  "icon": "calendar",
  "invitation": "Join us for pizza and code!",
  "status": "scheduled"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Nudge created successfully",
  "data": {
    "_id": "65b8f4e3a1b2c3d4e5f6g7h8",
    "type": "nudge",
    "uid": "18",
    "name": "Tech Meetup Tonight!",
    "status": "scheduled",
    "createdAt": "2024-01-31T10:00:00.000Z"
  }
}
```

---

### Example 2: Fetching Latest 10 Nudges

**Request:**
```bash
GET /api/v3/app/nudges?type=latest&limit=10&page=1
```

**Response:**
```json
{
  "success": true,
  "data": {
    "nudges": [
      {
        "_id": "65b8f4e3a1b2c3d4e5f6g7h8",
        "name": "Tech Meetup Tonight!",
        "icon": "calendar",
        "invitation": "Join us for pizza and code!",
        "schedule": {
          "date": "31/01/24",
          "time": { "from": "18:00" }
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 42,
      "pages": 5
    }
  }
}
```

---

### Example 3: Updating Nudge Status to Published

**Request:**
```bash
PUT /api/v3/app/nudges/65b8f4e3a1b2c3d4e5f6g7h8
Content-Type: application/json

{
  "status": "published",
  "publishedAt": "2024-01-31T12:00:00.000Z"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Nudge updated successfully",
  "data": {
    "_id": "65b8f4e3a1b2c3d4e5f6g7h8",
    "status": "published",
    "publishedAt": "2024-01-31T12:00:00.000Z",
    "updatedAt": "2024-01-31T12:00:00.000Z"
  }
}
```

---

## Error Handling

All API endpoints follow a consistent error response format.

### HTTP Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid request data |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server error |

### Error Response Format

```json
{
  "success": false,
  "error": {
    "message": "Descriptive error message"
  }
}
```

### Common Error Scenarios

1. **Invalid ObjectId Format**
```json
{
  "success": false,
  "error": {
    "message": "Invalid Nudge ID format"
  }
}
```

2. **Missing Required Fields**
```json
{
  "success": false,
  "error": {
    "message": "Nudge name is required"
  }
}
```

3. **Resource Not Found**
```json
{
  "success": false,
  "error": {
    "message": "Nudge not found"
  }
}
```

---

## Best Practices

### 1. Schema Flexibility
- The API accepts any additional fields beyond the documented structure
- Fields can be added or removed freely without breaking changes
- Use consistent field naming conventions

### 2. Pagination
- Always use pagination for list endpoints
- Default: `limit=5`, `page=1`
- Maximum recommended limit: 100

### 3. Date/Time Format
- Dates: `dd/mm/yy` format
- Time: `hh:mm` 24-hour format
- Timestamps: ISO 8601 format

### 4. Image Uploads
- Store image URLs in `files.image` field
- Support common formats: JPG, PNG, WebP
- Recommended max size: 5MB

### 5. Status Management
- Use consistent status values: `draft`, `scheduled`, `published`, `sent`
- Update `publishedAt` when changing status to `published`
- Always update `updatedAt` on modifications

---

## Conclusion

This API documentation provides a complete reference for implementing the Nudge creation and management system. The flexible, schema-less design allows for easy iteration and feature additions while maintaining consistency with NodeBB's architecture.

For Event API implementation, refer to the [main README](../README.md).
