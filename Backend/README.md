# FixMyStreet Backend API

Backend API server for FixMyStreet application built with Node.js, Express, and MySQL/PostgreSQL using Sequelize ORM.

## Features

- User authentication (Register/Login with JWT)
- Report/Complaint management (CRUD operations)
- File upload (images for reports)
- Notifications system (status updates)
- Dashboard statistics API
- SQL database with Sequelize ORM

## Prerequisites

- Node.js (v14 or higher)
- MySQL or PostgreSQL database
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the Backend directory (copy from `.env.example`):
```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=3306
DB_NAME=fixmystreet_db
DB_USER=root
DB_PASSWORD=your_password

JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRE=7d

UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880
```

3. Update `config/config.json` with your database credentials if needed.

4. Create the database:
```sql
CREATE DATABASE fixmystreet_db;
```

5. Run migrations to create tables:
```bash
npm run migrate
```

6. Start the server:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user (returns JWT token)
- `GET /api/auth/me` - Get current user (requires auth)

### Reports (`/api/reports`)
- `POST /api/reports` - Create new report (requires auth, supports file upload)
- `GET /api/reports` - Get all reports for logged-in user (requires auth)
- `GET /api/reports/:id` - Get single report by ID (requires auth)
- `PUT /api/reports/:id` - Update report status (requires auth)
- `DELETE /api/reports/:id` - Delete report (requires auth)

### Notifications (`/api/notifications`)
- `GET /api/notifications` - Get all notifications for user (requires auth)
- `PUT /api/notifications/:id/read` - Mark notification as read (requires auth)
- `PUT /api/notifications/read-all` - Mark all as read (requires auth)
- `DELETE /api/notifications/:id` - Delete notification (requires auth)

### Users (`/api/users`)
- `GET /api/users/dashboard/stats` - Get user dashboard statistics (requires auth)

## Request Headers

For protected routes, include the JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Example Requests

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Report (with file upload)
```bash
POST /api/reports
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "title": "Pothole on Main Street",
  "description": "Large pothole causing traffic issues",
  "location": "123 Main St, City",
  "priority": "high",
  "image": <file>
}
```

## Database Migrations

To create tables:
```bash
npm run migrate
```

To undo last migration:
```bash
npm run migrate:undo
```

## Project Structure

```
Backend/
├── config/           # Database configuration
├── controllers/      # Route controllers
├── middleware/       # Custom middleware (auth, upload, error handling)
├── migrations/       # Database migrations
├── models/          # Sequelize models
├── routes/          # API routes
└── uploads/         # Uploaded files directory
```

## Error Handling

The API returns consistent error responses:
```json
{
  "success": false,
  "message": "Error description"
}
```

Success responses:
```json
{
  "success": true,
  "message": "Success message",
  "data": {}
}
```

## Development

- Server runs on `http://localhost:5000` by default
- Health check: `GET /api/health`
- Database automatically syncs in development mode
- Use migrations for production database changes

## Notes

- Images are stored in the `uploads/` directory
- JWT tokens expire after 7 days (configurable)
- File uploads are limited to 5MB by default
- Only image files (jpeg, jpg, png, gif, webp) are allowed

