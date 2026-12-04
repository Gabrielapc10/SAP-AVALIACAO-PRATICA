const express = require("express")
const router = express.Router()

const tutorControllers = require("../controllers/tutorControllers.js")


router.get("/login", (req, res) => {
    res.render("login")
})
router.post("/login", tutorControllers.login)


router.get("/cadastrar", (req, res) => {
    res.render("tutores/cadastrar")
})
router.post("/cadastrar", tutorControllers.criar)


router.get("/listar", tutorControllers.listar)
router.get("/", tutorControllers.listar)


router.get("/editar/:id", tutorControllers.editar)
router.post("/editar/:id", tutorControllers.atualizar)

router.post("/deletar/:id", tutorControllers.deletar)

module.exports = router