const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {
  const Blogs = sequelize.define(
    "blogs",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      thumbnail: {
        type: DataTypes.STRING(255),
        allowNull: false,
        defaultValue: "",
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
        defaultValue: "''",
      },
    },
    {
      sequelize,
      tableName: "blogs",
      timestamps: true,
      paranoid: true,
    }
  );

  // ⭐ ADD ASSOCIATION HERE
  Blogs.associate = function (models) {
    Blogs.belongsTo(models.categories, {
      foreignKey: "category_id",
      as: "category",
    });
  };

  return Blogs;
};
