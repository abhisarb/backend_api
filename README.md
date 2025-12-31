# NodeBB Internship Assessment - Backend API

> A Node.js/Express backend API implementation for the NodeBB internship assessment, featuring Event and Nudge management APIs with MongoDB.

## 🎯 Overview

This project implements two key tasks:
1. **Event API** - Full CRUD REST API for event management
2. **Nudge API Documentation** - Comprehensive API documentation

## 🛠️ Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (native driver, no Mongoose)
- **Architecture**: Schema-less, flexible data model
- **Identifier**: MongoDB ObjectId as `_id`

## 📁 Project Structure

```
backend_api/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   └── eventController.js   # Event CRUD operations
├── middleware/
│   └── errorHandler.js      # Error handling
├── routes/
│   └── events.js            # Event API routes
├── docs/
│   └── NUDGE_API_DOCUMENTATION.md
├── .env.example             # Environment template
├── .gitignore
├── package.json
├── server.js                # Express server entry
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally or remote URI)

### Installation

1. **Clone and navigate to the project**
   ```bash
   cd C:\abhijeet\myproject\backend_api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   copy .env.example .env
   ```
   
   Edit `.env` with your MongoDB connection:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/nodebb_assessment
   NODE_ENV=development
   ```

4. **Start the server**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

## 📡 API Endpoints

### Base URL
```
http://localhost:3000/api/v3/app
```

### Event API

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/events?id={event_id}` | Get event by unique ID |
| `GET` | `/events?type=latest&limit=5&page=1` | Get events with pagination |
| `POST` | `/events` | Create new event |
| `PUT` | `/events/:id` | Update event |
| `DELETE` | `/events/:id` | Delete event |

### Example Requests

#### Create Event
```bash
POST http://localhost:3000/api/v3/app/events
Content-Type: application/json

{
  "name": "Tech Workshop 2024",
  "tagline": "Learn cutting-edge technologies",
  "schedule": {
    "date": "2024-03-15",
    "time": {
      "from": "10:00",
      "to": "16:00"
    }
  },
  "description": "A comprehensive workshop on modern web development",
  "moderator": "John Doe",
  "category": "Technology",
  "sub_category": "Web Development",
  "rigor_rank": 5,
  "attendees": ["user1", "user2"]
}
```

#### Get Event by ID
```bash
GET http://localhost:3000/api/v3/app/events?id=507f1f77bcf86cd799439011
```

#### Get Latest Events (Paginated)
```bash
GET http://localhost:3000/api/v3/app/events?type=latest&limit=10&page=1
```

#### Update Event
```bash
PUT http://localhost:3000/api/v3/app/events/507f1f77bcf86cd799439011
Content-Type: application/json

{
  "name": "Updated Event Name",
  "rigor_rank": 8
}
```

#### Delete Event
```bash
DELETE http://localhost:3000/api/v3/app/events/507f1f77bcf86cd799439011
```

## 🎨 Key Features

### Schema-less Design
- No rigid schemas (Mongoose not used)
- Flexible data model - add/remove fields freely
- MongoDB native driver for direct database operations

### Object Data Model

**Event Object Structure:**
```javascript
{
  "_id": ObjectId,           // MongoDB ObjectId (unique identifier)
  "type": "event",           // Type of entity
  "uid": "18",               // User ID
  "name": String,            // Event name (required)
  "tagline": String,         // Event tagline
  "schedule": {
    "date": String,          // Date in format
    "time": {
      "from": String,        // Start time
      "to": String           // End time
    }
  },
  "description": String,     // Event description
  "files": {
    "image": String          // Image file path/URL
  },
  "moderator": String,       // Event moderator
  "category": String,        // Main category
  "sub_category": String,    // Sub category
  "rigor_rank": Number,      // Difficulty level
  "attendees": Array,        // Array of attendee IDs
  "createdAt": Date,         // Auto-generated
  "updatedAt": Date          // Auto-updated
}
```

## 📚 Documentation

For detailed Nudge API documentation, see:
- [Nudge API Documentation](docs/NUDGE_API_DOCUMENTATION.md)

## 🧪 Testing

You can test the APIs using:
- **Postman** - Import endpoints and test
- **cURL** - Command-line testing
- **Thunder Client** (VS Code extension)
- **Browser** - For GET requests

## 🔒 Error Handling

All errors return a consistent JSON format:
```json
{
  "success": false,
  "error": {
    "message": "Error description"
  }
}
```

## 📋 Requirements Met

✅ Uses `mongodb` native driver (not Mongoose)  
✅ Schema-less, flexible data model  
✅ MongoDB ObjectId as `_id` unique identifier  
✅ Express.js framework  
✅ CRUD operations for Events  
✅ Pagination support  
✅ Comprehensive Nudge API documentation  

## 🤝 Contributing

This is an assessment project for NodeBB internship.

## 📄 License

ISC
