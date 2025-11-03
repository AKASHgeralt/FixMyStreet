# Fix MySQL Connection Issue

## Problem
MySQL service is running but connection to port 3306 is being refused.

## Solutions

### Solution 1: Check if MySQL requires a password

MySQL might require a password. Try these steps:

1. **Open MySQL Workbench** or use MySQL command line
2. **Try connecting** with your MySQL root password
3. **If connection works**, update the `.env` and `config/config.json` files with your password

### Solution 2: Update config with password

1. Open `Backend/.env` and add your MySQL root password:
   ```
   DB_PASSWORD=your_actual_password
   ```

2. Open `Backend/config/config.json` and update:
   ```json
   {
     "development": {
       "username": "root",
       "password": "your_actual_password",
       ...
     }
   }
   ```

3. Try running migrations again:
   ```bash
   npm run migrate
   ```

### Solution 3: Restart MySQL Service

Sometimes MySQL service needs to be restarted:

1. Open **Services** (services.msc)
2. Find **MySQL80** service
3. Right-click and select **Restart**
4. Wait a few seconds for it to fully start
5. Try migrations again

### Solution 4: Create database manually first

1. Open **MySQL Workbench** or command line
2. Connect to MySQL server
3. Run: `CREATE DATABASE IF NOT EXISTS fixmystreet_db;`
4. Then run: `npm run migrate`

### Solution 5: Check MySQL Port Binding

MySQL might be listening on a different port or interface:

1. Check MySQL configuration file (usually in `C:\ProgramData\MySQL\MySQL Server 8.0\my.ini`)
2. Look for `port=3306` setting
3. Check if `bind-address` is set to `127.0.0.1` or `0.0.0.0`

## Quick Test

Try running the database creation script:
```bash
node createDatabase.js
```

If it shows connection error, you likely need to set the password in `.env` and `config/config.json`.

## Current Configuration

- MySQL Service: Running (MySQL80)
- Config File: `Backend/config/config.json`
- Password: Currently set to `null` (update if you have a password)





