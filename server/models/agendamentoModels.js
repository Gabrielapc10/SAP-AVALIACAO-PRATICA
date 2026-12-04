const db = require("../config/db.js")

module.exports = {

    criarAgendamento: async (data_agendamento, horario, motivo, id_pet) => {
        const sql = `INSERT INTO tb_agendamentos (data_agendamento, horario, motivo, id_pet)
        VALUES (?, ?, ?, ?)`

        const [resultado] = await db.execute(sql, [data_agendamento, horario, motivo, id_pet])

        return resultado.insertId
    },

    listarAgendamentos: async (busca = "") => {
        if (busca) {
            const sql = `SELECT tb_agendamentos.*, 
                                tb_pets.nome AS nome_pet, 
                                tb_pets.especie, 
                                tb_pets.raca,
                                tb_tutores.nome AS nome_tutor, 
                                tb_tutores.telefone AS telefone_tutor
                         FROM tb_agendamentos
                         INNER JOIN tb_pets ON tb_agendamentos.id_pet = tb_pets.id_pet
                         INNER JOIN tb_tutores ON tb_pets.id_tutor = tb_tutores.id_tutor
                         WHERE tb_pets.nome LIKE ? OR tb_tutores.nome LIKE ?
                         ORDER BY tb_agendamentos.data_agendamento ASC, tb_agendamentos.horario ASC`
            const termo = `%${busca}%`
            const [linhas] = await db.execute(sql, [termo, termo])
            return linhas
        }

        const sql = `SELECT tb_agendamentos.*, 
                            tb_pets.nome AS nome_pet, 
                            tb_pets.especie, 
                            tb_pets.raca,
                            tb_tutores.nome AS nome_tutor, 
                            tb_tutores.telefone AS telefone_tutor
                     FROM tb_agendamentos
                     INNER JOIN tb_pets ON tb_agendamentos.id_pet = tb_pets.id_pet
                     INNER JOIN tb_tutores ON tb_pets.id_tutor = tb_tutores.id_tutor
                     ORDER BY tb_agendamentos.data_agendamento ASC, tb_agendamentos.horario ASC`

        const [linhas] = await db.execute(sql)

        return linhas
    },
    
    buscarAgendamentoPorId: async (id) => {
        const sql = `SELECT tb_agendamentos.*, 
                            tb_pets.nome AS nome_pet, 
                            tb_tutores.nome AS nome_tutor
                     FROM tb_agendamentos
                     INNER JOIN tb_pets ON tb_agendamentos.id_pet = tb_pets.id_pet
                     INNER JOIN tb_tutores ON tb_pets.id_tutor = tb_tutores.id_tutor
                     WHERE tb_agendamentos.id_agendamento = ?`
        const [linhas] = await db.execute(sql, [id])
        return linhas[0] || null
    },

    atualizarAgendamento: async (id, data_agendamento) => {
        const sql = `UPDATE tb_agendamentos
                     SET data_agendamento = ?
                     WHERE id_agendamento = ?`

        const [resultado] = await db.execute(sql, [data_agendamento, id])

        return resultado.affectedRows
    },

    deletarAgendamento: async (id) => {
        const sql = `DELETE FROM tb_agendamentos WHERE id_agendamento = ?`

        const [resultado] = await db.execute(sql, [id])

        return resultado.affectedRows
    }
}