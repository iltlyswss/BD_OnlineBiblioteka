module.exports = app => {
  const sections = require("../controllers/section.controller.js");
  var router = require("express").Router();

  router.post("/", sections.create);
  router.get("/", sections.findAll);
  router.get("/:id", sections.findOne);
  router.put("/:id", sections.update);
  router.delete("/:id", sections.delete);
  router.delete("/", sections.deleteAll);

  app.use("/api/sections", router);
};
