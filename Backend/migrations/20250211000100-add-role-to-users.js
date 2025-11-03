'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'role', {
      type: Sequelize.ENUM('citizen', 'government'),
      allowNull: false,
      defaultValue: 'citizen',
      after: 'password'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('users', 'role');
    // Drop enum type in MySQL is implicit with column removal; in Postgres you'd drop type
  }
};


