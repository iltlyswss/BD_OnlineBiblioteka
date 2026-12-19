module.exports = (sequelize, Sequelize) => {
  return sequelize.define("section", {
    id_section: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: Sequelize.STRING(50), allowNull: false, unique: true },
    id_base_sec: { type: Sequelize.INTEGER, allowNull: true },
    description: { type: Sequelize.STRING(256), allowNull: true }
  });
};
