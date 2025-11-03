# Quick Fix: Update MySQL Password

Since you can see `fixmystreet_db` in MySQL Workbench, you have the password. We just need to add it to the config files.

## Steps:

1. **Note your MySQL Workbench password** - The password you use to connect in MySQL Workbench

2. **Update `Backend/config/config.json`**:
   Change `"password": null,` to `"password": "your_password",`

3. **Update `Backend/.env`**:
   Change `DB_PASSWORD=` to `DB_PASSWORD=your_password`

4. **Run migrations again**:
   ```bash
   npm run migrate
   ```

## Or use the PowerShell script:

```powershell
.\update-config.ps1 -Password "your_mysql_password"
```

This will update both files automatically!





