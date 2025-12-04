import express from "express";
import { pizzas } from "../data.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Pizzas
 *   description: CRUD de pizzas
 */

/**
 * @swagger
 * /pizzas:
 *   get:
 *     tags: [Pizzas]
 *     summary: Lista todas as pizzas
 *     responses:
 *       200:
 *         description: Lista retornada com sucesso
 */
router.get("/", (req, res) => {
  res.json(pizzas);
});

/**
 * @swagger
 * /pizzas/{id}:
 *   get:
 *     tags: [Pizzas]
 *     summary: Busca uma pizza pelo ID
 *     parameters:
 *       - in: path
 *         name: id
 *     responses:
 *       200:
 *         description: Pizza retornada
 * Descrições trazidos por [Gabriel]
 */
router.get("/:id", (req, res) => {
  const pizza = pizzas.find((p) => p.id == req.params.id);
  pizza ? res.json(pizza) : res.status(404).json({ msg: "Pizza não encontrada" });
});

/**
 * @swagger
 * /pizzas:
 *   post:
 *     tags: [Pizzas]
 *     summary: Cria uma nova pizza
 */
router.post("/", (req, res) => {
  const nova = { id: Date.now(), ...req.body };
  pizzas.push(nova);
  res.status(201).json(nova);
});

/**
 * @swagger
 * /pizzas/{id}:
 *   put:
 *     tags: [Pizzas]
 *     summary: Atualiza uma pizza
 */
router.put("/:id", (req, res) => {
  const index = pizzas.findIndex((p) => p.id == req.params.id);
  pizzas[index] = { ...pizzas[index], ...req.body };
  res.json(pizzas[index]);
});

/**
 * @swagger
 * /pizzas/{id}:
 *   delete:
 *     tags: [Pizzas]
 *     summary: Remove uma pizza
 */
router.delete("/:id", (req, res) => {
  const index = pizzas.findIndex((p) => p.id == req.params.id);
  pizzas.splice(index, 1);
  res.json({ msg: "Pizza removida" });
});

export default router;
