module.exports = (sequelize, Sequelize) => {
  return sequelize.define("edition", {
    id_edition: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: Sequelize.STRING(50), allowNull: false, unique: true },
    isbn: { type: Sequelize.STRING(40), allowNull: false, unique: true },
    id_section: { type: Sequelize.INTEGER, allowNull: false },
    reg_number: { type: Sequelize.INTEGER, allowNull: true },
    publisher: { type: Sequelize.STRING(50), allowNull: false },
    description: { type: Sequelize.STRING(256), allowNull: true }
  });
};
