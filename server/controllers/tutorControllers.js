const tutorModels = require("../models/tutorModels.js")


module.exports = {
    login: async (req, res) => {
        try {

            const { email, senha } = req.body

            const tutorLogado = await tutorModels.login(email, senha)
           
            if (!tutorLogado) {
                return res.render("erro", {
                    mensagem: "Credenciais inválidas"
                })
            }

            req.session.usuario = tutorLogado

       
            req.session.save((erro) => {
                if (erro) {
                    return res.render("erro", {
                        erro,
                        mensagem: "Erro ao criar sessão"
                    })
                }

                return res.redirect("/tutores")
            })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao logar"
            })
        }
    },

    criar: async (req, res) => {
        try {
            const { nome, cpf, telefone, email, senha } = req.body


            await tutorModels.criarTutor(nome, cpf, telefone, email, senha)

            res.redirect("/tutores")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao cadastrar o tutor"
            })
        }
    },

    listar: async (req, res) => {
        try {
            const busca = req.query.busca || ""
            const listaTutores = await tutorModels.listarTutores(busca)

            res.render("tutores/listar", { listaTutores, busca })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao listar os tutores"
            })
        }
    },
    
    editar: async (req, res) => {
        try {
            const idTutor = req.params.id

            const tutor = await tutorModels.buscarTutorPorId(idTutor)

            if (!tutor) {
                return res.redirect("/tutores")
            }

            res.render("tutores/editar", { tutor })
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao buscar tutor"
            })
        }
    },

    atualizar: async (req, res) => {
        try {
            const idTutor = req.params.id

            const { nome, cpf, telefone, email } = req.body

            await tutorModels.atualizarTutor(
                idTutor,
                nome,
                cpf,
                telefone,
                email
            )

            res.redirect("/tutores")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao atualizar o tutor"
            })
        }
    },


    deletar: async (req, res) => {
        try {
            const idDaUrl = req.params.id

            await tutorModels.deletarTutor(idDaUrl)

        
            res.redirect("/tutores")
        }
        catch (erro) {
            console.log(erro)
            res.render("erro", {
                erro,
                mensagem: "Erro ao deletar o tutor"
            })
        }
    }
}