'use strict';

const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const passwordHash = await bcrypt.hash('akash1234', 10);
    await queryInterface.bulkInsert('government_users', [{
      name: 'akash',
      email: 'akash@gmail.com',
      password: passwordHash,
      department: 'Public Works',
      createdAt: new Date(),
      updatedAt: new Date()
    }]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('government_users', { email: 'akash@gmail.com' });
  }
};


