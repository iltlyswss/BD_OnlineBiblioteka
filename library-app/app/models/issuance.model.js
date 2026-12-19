module.exports = (sequelize, Sequelize) => {
  return sequelize.define("issuance", {
    id_issuance: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    id_tariff: { type: Sequelize.INTEGER, allowNull: false },
    issue_date: { type: Sequelize.DATEONLY, allowNull: false },
    order_time: { type: Sequelize.TIME, allowNull: false },
    payment_time: { type: Sequelize.TIME, allowNull: true },
    access_time: { type: Sequelize.TIME, allowNull: true }
  });
};
