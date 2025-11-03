'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class GovernmentUser extends Model {
    static associate(models) {
      // No direct relations required for now
    }
  }

  GovernmentUser.init({
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(120),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
        notEmpty: true
      }
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    department: {
      type: DataTypes.STRING(120),
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'GovernmentUser',
    tableName: 'government_users',
    timestamps: true
  });

  return GovernmentUser;
};


