# Manual Table Setup (Alternative Method)

Since migrations are having connection issues, you can create the tables manually using MySQL Workbench.

## Steps:

1. **Open MySQL Workbench**
2. **Connect to your MySQL server** (using your password: akash1234)
3. **Select the `fixmystreet_db` database** in the Navigator
4. **Open a new SQL tab** (File > New Query Tab or click the SQL editor icon)
5. **Copy and paste the contents of `create-tables.sql`** into the SQL editor
6. **Click Execute** (or press Ctrl+Enter / F9)
7. **Verify tables created**: You should see three tables:
   - `users`
   - `reports`
   - `notifications`

## After Tables are Created:

Once the tables are created, you can:
1. Start the backend server: `npm start` or `npm run dev`
2. Test the API endpoints
3. The tables will be ready for use

## Verify Setup:

Run this query in MySQL Workbench to verify:
```sql
USE fixmystreet_db;
SHOW TABLES;
DESCRIBE users;
DESCRIBE reports;
DESCRIBE notifications;
```

You should see all three tables with their columns properly defined.





