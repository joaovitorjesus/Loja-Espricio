const express = require("express");
const router = express.Router();
const { clienteController } = require("../controllers/clienteController");

// GET /clientes -> listar todos os clientes
router.get("/clientes", clienteController.listarClientes);

// POST /clientes -> criar novo cliente
router.post("/clientes", clienteController.criarCliente);

module.exports = { clienteRoutes: router };

