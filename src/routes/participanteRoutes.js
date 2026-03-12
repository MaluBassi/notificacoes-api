// src/routes/participanteRoutes.js
const express = require("express");
const router = express.Router();
const ParticipanteController = require("../controllers/ParticipanteController");

// Listar todos os participantes
router.get("/", ParticipanteController.index);

// Buscar participante por ID
router.get("/:id", ParticipanteController.show);

// Criar novo participante
router.post("/", ParticipanteController.store);

// Atualizar participante existente
router.put("/:id", ParticipanteController.update);

// Deletar participante
router.delete("/:id", ParticipanteController.destroy);

module.exports = router;