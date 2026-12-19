const db = require("../models");
const Section = db.sections;
const Op = db.Sequelize.Op;

// Создать новый раздел
exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({ message: "Content can not be empty!" });
    return;
  }

  const section = {
    name: req.body.name,
    description: req.body.description,
    id_base_sec: req.body.id_base_sec || null
  };

  Section.create(section)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Section."
      });
    });
};

// Получить все разделы
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Section.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving sections."
      });
    });
};

// Получить один раздел по id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Section.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Section with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error retrieving Section with id=" + id });
    });
};

// Обновить раздел по id
exports.update = (req, res) => {
  const id = req.params.id;

  Section.update(req.body, { where: { id_section: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Section was updated successfully." });
      else res.send({ message: `Cannot update Section with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Error updating Section with id=" + id });
    });
};

// Удалить раздел по id
exports.delete = (req, res) => {
  const id = req.params.id;

  Section.destroy({ where: { id_section: id } })
    .then(num => {
      if (num == 1) res.send({ message: "Section was deleted successfully!" });
      else res.send({ message: `Cannot delete Section with id=${id}.` });
    })
    .catch(() => {
      res.status(500).send({ message: "Could not delete Section with id=" + id });
    });
};

// Удалить все разделы
exports.deleteAll = (req, res) => {
  Section.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Sections were deleted successfully!` }))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all sections."
      });
    });
};
