const db = require("../models");
const Edition = db.editions;
const QueryTypes = db.Sequelize.QueryTypes;

exports.create = (req, res) => {
  if (!req.body.title) {
    res.status(400).send({ message: "Title can not be empty!" });
    return;
  }

  const edition = {
    title: req.body.title,
    author: req.body.author || null,
    id_section: req.body.id_section || null
  };

  Edition.create(edition)
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Edition."
      });
    });
};

exports.findAll = (req, res) => {
  Edition.findAll()
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving editions."
      });
    });
};

exports.getSectionName = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    "SELECT s.name FROM sections s LEFT JOIN editions e ON s.id_section = e.id_section WHERE e.id_edition = :id",
    {
      replacements: { id },
      type: QueryTypes.SELECT
    }
  )
    .then(result => {
      if (!result || result.length === 0) {
        res.status(404).send({ message: `Edition with id=${id} not found.` });
        return;
      }
      res.send({ name: result[0].name ? result[0].name : "NO_NAME_ERROR" });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting section name."
      });
    });
};
