"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Report extends Model {
    static associate(models) {
      // Define association with User (admin)
      Report.belongsTo(models.User, {
        foreignKey: "adminId",
        as: "admin",
      });

      // Define association with Event (for most popular event)
      Report.belongsTo(models.Event, {
        foreignKey: "mostPopularEvent",
        as: "popularEvent",
      });
    }
  }

  Report.init(
    {
      adminId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "Users",
          key: "id",
        },
      },
      startDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      endDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      totalSessions: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      mostPopularEvent: {
        type: DataTypes.INTEGER,
        references: {
          model: "Events",
          key: "id",
        },
      },
      participationRate: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0.0,
      },
    },
    {
      sequelize,
      modelName: "Report",
    }
  );

  return Report;
};
