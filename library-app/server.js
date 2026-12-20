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
    background-color: #ffeef5 !important;
    color: #2b091b !important;
  }

  /* Тексты, заголовки, пути и подписи */
  .swagger-ui h1, .swagger-ui h2, .swagger-ui h3, .swagger-ui h4,
  .swagger-ui .opblock-tag, .swagger-ui .opblock-tag small,
  .swagger-ui .opblock-summary-path, .swagger-ui .opblock-summary-description,
  .swagger-ui .opblock-section-header h4, .swagger-ui .parameter__name,
  .swagger-ui .parameter__type, .swagger-ui .response-col_status,
  .swagger-ui .response-col_description, .swagger-ui .tab li button,
  .swagger-ui .model-title, .swagger-ui .prop-name, .swagger-ui label,
  .swagger-ui p, .swagger-ui span, .swagger-ui div {
    color: #2b091b !important;
  }

  /* Шапка */
  .swagger-ui .topbar {
    background-color: #d63384 !important;
    border-bottom: 3px solid #9d1757 !important;
  }
  .swagger-ui .topbar a, .swagger-ui .topbar a span {
    color: #ffffff !important;
  }

  /* Блоки Parameters / Request body / Responses (убираем зелёный!) */
  .swagger-ui .opblock-section-header,
  .swagger-ui .table-container .responses-table thead tr,
  .swagger-ui .parameters-col_description,
  .swagger-ui .opblock-body pre {
    background: #ffd6e7 !important;
    color: #2b091b !important;
    box-shadow: none !important;
    border-color: #f3a6c8 !important;
  }

  /* Карточки методов */
  .swagger-ui .opblock.opblock-post {
    background: #fff5f9 !important;
    border-color: #c2185b !important;
  }
  .swagger-ui .opblock.opblock-post .opblock-summary-method {
    background: #c2185b !important;
    color: #ffffff !important;
  }

  .swagger-ui .opblock.opblock-get {
    background: #fff0f6 !important;
    border-color: #e83e8c !important;
  }
  .swagger-ui .opblock.opblock-get .opblock-summary-method {
    background: #e83e8c !important;
    color: #ffffff !important;
  }

  /* Кнопки и селекты */
  .swagger-ui .btn, .swagger-ui select {
    background-color: #ffe3ef !important;
    color: #2b091b !important;
    border-color: #d63384 !important;
  }
  .swagger-ui .btn.execute {
    background-color: #c2185b !important;
    border-color: #9d1757 !important;
    color: #ffffff !important;
  }

  /* Блок JSON-примера оставляем тёмным с контрастным текстом */
  .swagger-ui .highlight-code,
  .swagger-ui .microlight,
  .swagger-ui .opblock-body .highlight-code pre {
    background: #24101a !important;
    color: #ffd6e7 !important;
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