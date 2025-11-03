require('dotenv').config();
const { Sequelize } = require('sequelize');

// Try to connect with current config
const sequelize = new Sequelize(
  process.env.DB_NAME || 'fixmystreet_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: console.log
  }
);

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✓ Connection successful!');
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('✗ Connection failed:', error.message);
    console.log('\nTroubleshooting:');
    console.log('1. Make sure MySQL service is running');
    console.log('2. Check your MySQL password in .env file');
    console.log('3. Verify DB_HOST, DB_PORT, DB_USER in .env');
    console.log('\nCurrent config:');
    console.log(`  DB_HOST: ${process.env.DB_HOST || 'localhost'}`);
    console.log(`  DB_PORT: ${process.env.DB_PORT || 3306}`);
    console.log(`  DB_USER: ${process.env.DB_USER || 'root'}`);
    console.log(`  DB_PASSWORD: ${process.env.DB_PASSWORD ? '***' : '(empty)'}`);
    process.exit(1);
  }
}

testConnection();





