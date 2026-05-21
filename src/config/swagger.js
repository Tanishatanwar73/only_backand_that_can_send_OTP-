const swaggerUi = require("swagger-ui-express");

const YAML = require("yamljs");

const swaggerDocument = YAML.load(
    "./src/docs/swagger.yaml"
);

const swaggerDocs = (app) => {

    app.use(
        "/api-docs",
        swaggerUi.serve,
        swaggerUi.setup(swaggerDocument)
    );

};

module.exports = swaggerDocs;
