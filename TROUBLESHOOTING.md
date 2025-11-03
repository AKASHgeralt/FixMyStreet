# Troubleshooting Guide

## Common Errors and Solutions

### 1. "Unable to connect to server" Error

**Problem:** Frontend cannot reach backend API at `http://localhost:5000`

**Solutions:**
- ✅ Make sure the backend server is running:
  ```bash
  cd Backend
  npm start
  ```
- ✅ Check if the backend is listening on port 5000:
  - You should see: `Server running on port 5000`
- ✅ Verify the API URL in `Frontend/src/services/api.js`:
  - Should be: `const API_BASE_URL = 'http://localhost:5000/api';`

### 2. Database Connection Errors

**Problem:** Backend cannot connect to MySQL database

**Solutions:**
- ✅ Check MySQL is running:
  ```bash
  # Windows
  services.msc (look for MySQL service)
  ```
- ✅ Verify database credentials in `Backend/.env`:
  ```
  DB_HOST=localhost
  DB_PORT=3307
  DB_NAME=fixmystreet_db
  DB_USER=root
  DB_PASSWORD=akash1234
  ```
- ✅ Make sure the database exists:
  ```bash
  cd Backend
  node createDatabase.js
  ```
- ✅ Run migrations:
  ```bash
  npx sequelize-cli db:migrate
  ```

### 3. CORS Errors

**Problem:** Browser blocks API requests due to CORS policy

**Solutions:**
- ✅ CORS should already be enabled in `Backend/server.js`:
  ```javascript
  app.use(cors());
  ```
- ✅ If issues persist, check browser console for CORS errors

### 4. Authentication Errors

**Problem:** "Invalid token" or "Token expired" errors

**Solutions:**
- ✅ Clear localStorage and login again:
  ```javascript
  // In browser console:
  localStorage.clear()
  ```
- ✅ Make sure JWT_SECRET is set in `Backend/.env`:
  ```
  JWT_SECRET=your-secret-key-here
  JWT_EXPIRE=30d
  ```

### 5. File Upload Errors

**Problem:** Images not uploading

**Solutions:**
- ✅ Check if `Backend/uploads` folder exists:
  ```bash
  cd Backend
  mkdir uploads
  ```
- ✅ Verify multer configuration in `Backend/middleware/upload.js`

### 6. API Route Not Found (404)

**Problem:** API endpoints return 404

**Solutions:**
- ✅ Check route paths match:
  - Backend routes start with `/api`
  - Frontend calls should include `/api` prefix
- ✅ Verify routes are registered in `Backend/server.js`

## Quick Checklist

Before reporting an error, please check:

- [ ] Backend server is running (`npm start` in Backend folder)
- [ ] MySQL service is running
- [ ] Database exists and migrations are run
- [ ] `.env` file has correct credentials
- [ ] Frontend dev server is running (`npm run dev` in Frontend folder)
- [ ] Browser console shows specific error message
- [ ] Network tab shows API request details

## Getting More Information

### Check Backend Logs
Look at the terminal where backend is running for error messages.

### Check Browser Console
1. Open DevTools (F12)
2. Go to Console tab
3. Look for red error messages
4. Go to Network tab to see API requests/responses

### Test Backend Directly
```bash
# Health check
curl http://localhost:5000/api/health

# Should return:
# {"success":true,"message":"API is running","timestamp":"..."}
```

### Test Database Connection
```bash
cd Backend
node test-connection.js
```

## Still Having Issues?

1. **Check the exact error message** - Copy the full error from browser console
2. **Check backend logs** - Look at the terminal running `npm start`
3. **Verify all services are running:**
   - MySQL service
   - Backend server (port 5000)
   - Frontend dev server (usually port 5173 or 3000)





