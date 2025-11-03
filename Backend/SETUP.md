# Database Setup Instructions

## Step 1: Create the Database

Open MySQL command line or MySQL Workbench and run:

```sql
CREATE DATABASE IF NOT EXISTS fixmystreet_db;
```

Or run the SQL file:
```bash
mysql -u root -p < create-database.sql
```

## Step 2: Create .env File

Create a `.env` file in the Backend directory with the following content:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=fixmystreet_db
DB_USER=root
DB_PASSWORD=your_mysql_password_here

# JWT Configuration
JWT_SECRET=fixmystreet-secret-key-change-in-production-12345
JWT_EXPIRE=7d

# File Upload Configuration
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880
```

**Important:** Replace `your_mysql_password_here` with your actual MySQL root password (if you have one set).

## Step 3: Update config.json (if needed)

If your MySQL credentials differ from the defaults in `config/config.json`, update them there as well.

## Step 4: Run Migrations

After creating the database and setting up .env, run:
```bash
npm run migrate
```

This will create all the necessary tables in the database.





