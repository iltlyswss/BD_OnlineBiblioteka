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
  }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.sections = require("./section.model.js")(sequelize, Sequelize);
db.editions = require("./edition.model.js")(sequelize, Sequelize);
db.tariffs = require("./tariff.model.js")(sequelize, Sequelize);
db.issuances = require("./issuance.model.js")(sequelize, Sequelize);

// Связи (внешние ключи)
db.sections.belongsTo(db.sections, { foreignKey: "id_base_sec", targetKey: "id_section" });
db.sections.hasMany(db.sections, { foreignKey: "id_base_sec", sourceKey: "id_section" });

db.editions.belongsTo(db.sections, { foreignKey: "id_section", targetKey: "id_section" });
db.sections.hasMany(db.editions, { foreignKey: "id_section", sourceKey: "id_section" });

db.issuances.belongsTo(db.tariffs, { foreignKey: "id_tariff", targetKey: "id_tariff" });
db.tariffs.hasMany(db.issuances, { foreignKey: "id_tariff", sourceKey: "id_tariff" });

module.exports = db;
