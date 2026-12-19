const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  },
  define: { underscored: true }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.sections = require("./section.model.js")(sequelize, Sequelize);
db.editions = require("./edition.model.js")(sequelize, Sequelize);
db.tariffs = require("./tariff.model.js")(sequelize, Sequelize);
db.issuances = require("./issuance.model.js")(sequelize, Sequelize);

require("./references.model.js")(db);

module.exports = db;