module.exports = app => {
  const editions = require("../controllers/edition.controller.js");
  var router = require("express").Router();

  router.post("/", editions.create);
  router.get("/", editions.findAll);
  router.get("/:id/sectionname", editions.getSectionName);

  app.use("/api/editions", router);
};
