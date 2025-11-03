'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Report extends Model {
    static associate(models) {
      // Define associations here
      Report.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });
      Report.hasMany(models.Notification, {
        foreignKey: 'reportId',
        as: 'notifications',
        onDelete: 'SET NULL'
      });
    }
  }
  
  Report.init({
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        len: [1, 200],
        notEmpty: true
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    location: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true
    },
    imageUrl: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('pending', 'in-progress', 'resolved'),
      defaultValue: 'pending',
      allowNull: false
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high'),
      defaultValue: 'medium',
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Report',
    tableName: 'reports',
    timestamps: true,
    underscored: false,
    hooks: {
      afterUpdate: async (report, options) => {
        // Create notification when status changes
        if (report.changed('status')) {
          const oldStatus = report._previousDataValues?.status;
          if (oldStatus && oldStatus !== report.status) {
            const statusLabels = {
              'pending': 'Pending',
              'in-progress': 'In Progress',
              'resolved': 'Resolved'
            };
            
            const message = report.status === 'resolved'
              ? `Your report "${report.title}" has been resolved`
              : `Your report "${report.title}" status changed to ${statusLabels[report.status]}`;

            await sequelize.models.Notification.create({
              userId: report.userId,
              reportId: report.id,
              type: 'status-update',
              message: message,
              status: report.status,
              read: false
            });
          }
        }
      }
    }
  });
  
  return Report;
};

