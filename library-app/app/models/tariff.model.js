module.exports = (sequelize, Sequelize) => {
  return sequelize.define("tariff", {
    id_tariff: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    category: { type: Sequelize.STRING(50), allowNull: false },
    tariff_date: { type: Sequelize.DATEONLY, allowNull: false }
  });
};
