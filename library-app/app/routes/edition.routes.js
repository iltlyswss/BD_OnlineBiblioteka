module.exports = app => {
  const editions = require("../controllers/edition.controller.js");
  var router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Edition:
   *       type: object
   *       properties:
   *         id_edition:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: Book 1
   *         isbn:
   *           type: string
   *           example: 978-5-00000-001-1
   *         id_section:
   *           type: integer
   *           example: 1
   *         reg_number:
   *           type: string
   *           nullable: true
   *           example: null
   *         publisher:
   *           type: string
   *           example: Publisher 1
   *         description:
   *           type: string
   *           nullable: true
   *           example: null
   */

  /**
   * @swagger
   * /api/editions:
   *   post:
   *     summary: Create a new Edition
   *     tags: [Editions]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Edition'
   *     responses:
   *       200:
   *         description: Edition created
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Edition'
   */
  router.post("/", editions.create);

  /**
   * @swagger
   * /api/editions:
   *   get:
   *     summary: Retrieve a list of editions
   *     tags: [Editions]
   *     responses:
   *       200:
   *         description: A list of editions
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Edition'
   */
  router.get("/", editions.findAll);

  /**
   * @swagger
   * /api/editions/{id}/sectionname:
   *   get:
   *     summary: Get section name by edition ID
   *     tags: [Editions]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: The edition ID
   *     responses:
   *       200:
   *         description: Section name retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 name:
   *                   type: string
   *                   example: Fiction
   *       404:
   *         description: Edition not found
   */
  router.get("/:id/sectionname", editions.getSectionName);

  app.use("/api/editions", router);
};