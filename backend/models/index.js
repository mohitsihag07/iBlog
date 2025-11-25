"use strict";

const fs = require("fs");
const path = require("path");
const Sequelize = require("sequelize");
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || "development";
const config = require(__dirname + "/../config/config.json")[env];

const db = {};

let sequelize = new Sequelize(config.database, config.username, config.password, config);

fs.readdirSync(__dirname)
  .filter((file) => {
    return (
      file.indexOf(".") !== 0 &&
      file !== basename &&
      file.slice(-3) === ".js"
    );
  })
  .forEach((file) => {
    const model = require(path.join(__dirname, file))(
      sequelize,
      Sequelize.DataTypes
    );
    db[model.name] = model;
  });

// Associations
db.blogs.belongsTo(db.users, { foreignKey: "user_id" });
db.users.hasMany(db.blogs, { foreignKey: "user_id" });



db.blogs.belongsTo(db.categories, {
  foreignKey: "category_id",
  as: "category"
});

db.categories.hasMany(db.blogs, {
  foreignKey: "category_id",
  as: "blogs"
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
