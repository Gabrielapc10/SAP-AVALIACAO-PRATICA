const agendamentoModels = require("../models/agendamentoModels.js")
const petModels = require("../models/petModels.js")


module.exports = {
    novo: async (req, res) => {
        try {
            const listaPets = await petModels.listarPets()

            res.render("agendamentos/cadastrar", { listaPets })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao carregar formulário de agendamento"
            })
        }
    },

    criar: async (req, res) => {
        try {
            const { data_agendamento, horario, motivo, id_pet } = req.body

            await agendamentoModels.criarAgendamento(
                data_agendamento,
                horario,
                motivo,
                id_pet
            )

            res.redirect("/agendamentos")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao criar o agendamento"
            })
        }
    },

    listar: async (req, res) => {
        try {
            const busca = req.query.busca || ""
            const listaAgendamentos = await agendamentoModels.listarAgendamentos(busca)

            res.render("agendamentos/listar", { listaAgendamentos, busca })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao listar os agendamentos"
            })
        }
    },

    editar: async (req, res) => {
        try {
            const idAgendamento = req.params.id

            const agendamento = await agendamentoModels.buscarAgendamentoPorId(idAgendamento)

            if (!agendamento) {
                return res.redirect("/agendamentos")
            }

            res.render("agendamentos/editar", { agendamento })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao buscar agendamento"
            })
        }
    },

    atualizar: async (req, res) => {
        try {
            const idAgendamento = req.params.id

            const { data_agendamento } = req.body

            await agendamentoModels.atualizarAgendamento(
                idAgendamento,
                data_agendamento
            )

            res.redirect("/agendamentos")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao atualizar o agendamento"
            })
        }
    },

    deletar: async (req, res) => {
        try {
            const idDaUrl = req.params.id

            await agendamentoModels.deletarAgendamento(idDaUrl)

            res.redirect("/agendamentos")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao deletar o agendamento"
            })
        }
    }
}