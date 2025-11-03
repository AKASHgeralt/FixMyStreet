require('dotenv').config();
const { Sequelize } = require('sequelize');

// Connect without specifying database to create it
const sequelize = new Sequelize(
  '', // No database name
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: console.log
  }
);

async function createDatabase() {
  try {
    // Test connection
    await sequelize.authenticate();
    console.log('Connected to MySQL server');

    // Create database
    const dbName = process.env.DB_NAME || 'fixmystreet_db';
    await sequelize.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    console.log(`Database '${dbName}' created successfully!`);

    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('Error creating database:', error.message);
    console.log('\nPlease make sure:');
    console.log('1. MySQL server is running');
    console.log('2. MySQL credentials in .env file are correct');
    console.log('3. MySQL user has CREATE DATABASE privileges');
    process.exit(1);
  }
}

createDatabase();





