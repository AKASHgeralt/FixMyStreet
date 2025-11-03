# Database Setup Guide

## Status
✅ `.env` file has been created successfully

## Next Steps

### Option 1: If MySQL is NOT installed

1. **Install MySQL:**
   - Download MySQL from: https://dev.mysql.com/downloads/mysql/
   - Or install XAMPP (includes MySQL): https://www.apachefriends.org/
   - During installation, note your MySQL root password

2. **Update .env file:**
   - Open `Backend/.env`
   - Update `DB_PASSWORD=` with your MySQL root password
   - Example: `DB_PASSWORD=your_mysql_password`

3. **Start MySQL service:**
   - If using MySQL standalone: Start MySQL service
   - If using XAMPP: Start MySQL from XAMPP Control Panel

4. **Create database:**
   ```bash
   node createDatabase.js
   ```

### Option 2: If MySQL IS installed

1. **Check if MySQL is running:**
   - Open Services (services.msc) and check if MySQL service is running
   - Or check Task Manager for MySQL processes

2. **Update .env file with correct credentials:**
   - Open `Backend/.env`
   - Update `DB_PASSWORD=` if you have a password set
   - Update `DB_PORT=3306` if MySQL uses a different port
   - Update `DB_USER=root` if you use a different user

3. **Test MySQL connection:**
   - Open MySQL command line or MySQL Workbench
   - Try connecting with the credentials from .env

4. **Create database manually (Alternative):**
   - Open MySQL command line or MySQL Workbench
   - Run: `CREATE DATABASE IF NOT EXISTS fixmystreet_db;`

5. **Or use the script:**
   ```bash
   node createDatabase.js
   ```

### Option 3: Use Manual SQL

If you prefer to create the database manually:

1. Open MySQL Workbench or MySQL command line
2. Connect to your MySQL server
3. Run:
   ```sql
   CREATE DATABASE IF NOT EXISTS fixmystreet_db;
   ```
4. Verify: `SHOW DATABASES;`

## After Database Creation

Once the database is created, run migrations to create tables:

```bash
npm run migrate
```

This will create:
- `users` table
- `reports` table  
- `notifications` table

## Current .env Configuration

Your current `.env` file is set to:
- **Database:** fixmystreet_db
- **Host:** localhost
- **Port:** 3306
- **User:** root
- **Password:** (empty - update if you have a password)

## Troubleshooting

**If you get "Access denied" error:**
- Check your MySQL root password in .env
- Make sure MySQL user has CREATE DATABASE privileges

**If you get "Can't connect to MySQL server":**
- Check if MySQL service is running
- Verify host and port in .env
- Check Windows Firewall settings

**If you get "Unknown database":**
- The database was not created yet
- Run the createDatabase.js script or create manually





