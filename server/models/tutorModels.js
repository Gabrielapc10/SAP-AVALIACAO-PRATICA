const db = require("../config/db.js")

module.exports = {

    login: async (email, senha) => {
        const sql = `SELECT * FROM tb_tutores
                    WHERE email = ? AND senha = ?`

        const [resultado] = await db.execute(sql, [email, senha])

        return resultado[0] || null
    },

    criarTutor: async (nome, cpf, telefone, email, senha) => {
        const sql = `INSERT INTO tb_tutores (nome, cpf, telefone, email, senha)
        VALUES (?, ?, ?, ?, ?)`

        const [resultado] = await db.execute(sql, [nome, cpf, telefone, email, senha])

        return resultado.insertId
    },

    listarTutores: async (busca = "") => {
        if (busca) {
            const sql = `SELECT * FROM tb_tutores WHERE nome LIKE ? OR cpf LIKE ?`
            const termo = `%${busca}%`
            const [linhas] = await db.execute(sql, [termo, termo])
            return linhas
        }

        const sql = `SELECT * FROM tb_tutores`
        const [linhas] = await db.execute(sql)
        return linhas
    },
    
    buscarTutorPorId: async (id) => {
        const sql = `SELECT * FROM tb_tutores WHERE id_tutor = ?`
        const [linhas] = await db.execute(sql, [id])
        return linhas[0] || null
    },

    atualizarTutor: async (id, nome, cpf, telefone, email) => {
        const sql = `UPDATE tb_tutores
                     SET nome = ?, cpf = ?, telefone = ?, email = ?
                     WHERE id_tutor = ?`

        const [resultado] = await db.execute(sql, [nome, cpf, telefone, email, id])

        return resultado.affectedRows
    },

    deletarTutor: async (id) => {
        const sql = `DELETE FROM tb_tutores WHERE id_tutor = ?`

        const [resultado] = await db.execute(sql, [id])

        return resultado.affectedRows
    }
}