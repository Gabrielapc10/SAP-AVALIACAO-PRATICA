const express = require("express")
const router = express.Router()

const petControllers = require("../controllers/petControllers.js")


router.get("/cadastrar", petControllers.novo)
router.post("/cadastrar", petControllers.criar)


router.get("/listar", petControllers.listar)
router.get("/", petControllers.listar)


router.post("/deletar/:id", petControllers.deletar)

module.exports = router