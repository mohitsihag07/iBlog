const Sequelize = require("sequelize");

module.exports = function (sequelize, DataTypes) {
  const Categories = sequelize.define(
    "categories",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: true,
        defaultValue: "",
      },
      image: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
    },
    {
      sequelize,
      tableName: "categories",
      timestamps: true,
      paranoid: true,
    }
  );

  // ⭐ ADD ASSOCIATION HERE
  Categories.associate = function (models) {
    Categories.hasMany(models.blogs, {
      foreignKey: "category_id",
      as: "blogs",
    });
  };

  return Categories;
};
