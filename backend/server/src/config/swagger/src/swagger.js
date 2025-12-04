// configurações para uso do swagger - [Gabriel e Heloysa]
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Pizzaria",
      version: "1.0.0",
      description: "Documentação da API de Pizzas",
    },
  },
  apis: ["./src/routes/*.js"],
};

export const swaggerSpec = swaggerJsdoc(options);
export const swaggerUiSetup = swaggerUi.setup(swaggerSpec);
export const swaggerUiServe = swaggerUi.serve;
