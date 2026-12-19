module.exports = (db) => {
  // Иерархия разделов (sections -> sections)
  db.sections.belongsTo(db.sections, {
    foreignKey: "id_base_sec",
    targetKey: "id_section",
    constraints: true
  });
  db.sections.hasMany(db.sections, {
    foreignKey: "id_base_sec",
    sourceKey: "id_section"
  });

  // Раздел -> Издания
  db.editions.belongsTo(db.sections, {
    foreignKey: "id_section",
    targetKey: "id_section",
    constraints: true
  });
  db.sections.hasMany(db.editions, {
    foreignKey: "id_section",
    sourceKey: "id_section"
  });

  // Тариф -> Выдачи
  db.issuances.belongsTo(db.tariffs, {
    foreignKey: "id_tariff",
    targetKey: "id_tariff",
    constraints: true
  });
  db.tariffs.hasMany(db.issuances, {
    foreignKey: "id_tariff",
    sourceKey: "id_tariff"
  });
};
