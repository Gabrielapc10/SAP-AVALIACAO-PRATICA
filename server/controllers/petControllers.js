const petModels = require("../models/petModels.js")
const tutorModels = require("../models/tutorModels.js")


module.exports = {
    novo: async (req, res) => {
        try {
            const listaTutores = await tutorModels.listarTutores()

            res.render("pets/cadastrar", { listaTutores })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao carregar formulário de cadastro de pet"
            })
        }
    },

    criar: async (req, res) => {
        try {
            const { nome, especie, raca, idade, id_tutor } = req.body

            await petModels.criarPet(nome, especie, raca, idade, id_tutor)

            res.redirect("/pets")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao cadastrar o pet"
            })
        }
    },

    listar: async (req, res) => {
        try {
            const busca = req.query.busca || ""
            const listaPets = await petModels.listarPets(busca)

            res.render("pets/listar", { listaPets, busca })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao listar os pets"
            })
        }
    },

    deletar: async (req, res) => {
        try {
            const idDaUrl = req.params.id

            await petModels.deletarPet(idDaUrl)

            res.redirect("/pets")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao deletar o pet"
            })
        }
    }
}