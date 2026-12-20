require("dotenv").config();

const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const app = express();
app.use(cors({ origin: "*" }));

const PORT = process.env.NODE_DOCKER_PORT || 8080;

// Настройка Swagger
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Online-Library API",
      version: "1.0.0",
      description: "API documentation for Online-Library application"
    },
    servers: [
      {
        url: "http://localhost:6868"
      }
    ]
  },
  apis: ["./app/routes/*.routes.js"]
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);

const pinkSwaggerCss = `
  html, body, .swagger-ui, .swagger-ui .wrapper {
    background-color: #fff0f6 !important;
    color: #4a0e2e !important;
  }
  .swagger-ui .topbar {
    background-color: #ff69b4 !important;
    border-bottom: 3px solid #d63384 !important;
  }
  .swagger-ui .topbar a, .swagger-ui .info .title {
    color: #b51763 !important;
  }
  .swagger-ui .opblock.opblock-post {
    background: rgba(255, 105, 180, 0.16) !important;
    border-color: #c2185b !important;
  }
  .swagger-ui .opblock.opblock-post .opblock-summary-method {
    background: #c2185b !important;
  }
  .swagger-ui .opblock.opblock-get {
    background: rgba(232, 62, 140, 0.14) !important;
    border-color: #e83e8c !important;
  }
  .swagger-ui .opblock.opblock-get .opblock-summary-method {
    background: #e83e8c !important;
  }
  .swagger-ui .scheme-container, .swagger-ui section.models {
    background: #ffe4ef !important;
    border-color: #f5b8d0 !important;
  }
  .swagger-ui .btn.execute {
    background-color: #d63384 !important;
    border-color: #d63384 !important;
  }
`;
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocs, { customCss: pinkSwaggerCss })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => console.log("Synced db."))
  .catch((err) => console.log("Failed to sync db: " + err.message));

app.get("/", (req, res) => {
  res.json({ message: "Welcome to online-library application." });
});

require("./app/routes/section.routes")(app);
require("./app/routes/edition.routes")(app);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});