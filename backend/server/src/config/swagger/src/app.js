import authRoutes from "./routes/auth.routes.js";

app.use("/login", authRoutes);
app.use("/pizzas", pizzaRoutes);

import express from "express";
import cors from "cors";
import pizzaRoutes from "./routes/pizzas.routes.js";
import { swaggerUiServe, swaggerUiSetup } from "../swagger.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/pizzas", pizzaRoutes);

// Swagger entra em cena aqui - [Gabriel e Heloysa]
app.use("/api-docs", swaggerUiServe, swaggerUiSetup);

app.listen(3000, () => console.log("API rodando em http://localhost:3000"));
export default app;