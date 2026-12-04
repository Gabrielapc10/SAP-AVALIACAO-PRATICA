const express = require("express")
const router = express.Router()

const agendamentoControllers = require("../controllers/agendamentoControllers.js")


router.get("/cadastrar", agendamentoControllers.novo)
router.post("/cadastrar", agendamentoControllers.criar)


router.get("/listar", agendamentoControllers.listar)
router.get("/", agendamentoControllers.listar)

router.get("/editar/:id", agendamentoControllers.editar)
router.post("/editar/:id", agendamentoControllers.atualizar)

router.post("/deletar/:id", agendamentoControllers.deletar)

module.exports = router