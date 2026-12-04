const db = require("../config/db.js")

module.exports = {

    criarPet: async (nome, especie, raca, idade, id_tutor) => {
        const sql = `INSERT INTO tb_pets (nome, especie, raca, idade, id_tutor)
        VALUES (?, ?, ?, ?, ?)`

        const [resultado] = await db.execute(sql, [nome, especie, raca, idade, id_tutor])

        return resultado.insertId
    },

    listarPets: async (busca = "") => {
        if (busca) {
            const sql = `SELECT tb_pets.*, tb_tutores.nome AS nome_tutor
                         FROM tb_pets
                         INNER JOIN tb_tutores ON tb_pets.id_tutor = tb_tutores.id_tutor
                         WHERE tb_pets.nome LIKE ? OR tb_tutores.nome LIKE ?`
            const termo = `%${busca}%`
            const [linhas] = await db.execute(sql, [termo, termo])
            return linhas
        }

        const sql = `SELECT tb_pets.*, tb_tutores.nome AS nome_tutor
                     FROM tb_pets
                     INNER JOIN tb_tutores ON tb_pets.id_tutor = tb_tutores.id_tutor`

        const [linhas] = await db.execute(sql)

        return linhas
    },

    buscarPetPorId: async (id) => {
        const sql = `SELECT tb_pets.*, tb_tutores.nome AS nome_tutor
                     FROM tb_pets
                     INNER JOIN tb_tutores ON tb_pets.id_tutor = tb_tutores.id_tutor
                     WHERE tb_pets.id_pet = ?`
        const [linhas] = await db.execute(sql, [id])
        return linhas[0] || null
    },

    deletarPet: async (id) => {
        const sql = `DELETE FROM tb_pets WHERE id_pet = ?`

        const [resultado] = await db.execute(sql, [id])

        return resultado.affectedRows
    }
}