const express = require("express")
const app = express()

const path = require("path")

require("dotenv").config()

const port = process.env.PORT || 5000

app.set("view engine", "ejs")

app.set("views", path.join(__dirname, "../sistema_veterinario/client/view"))


app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const session = require("express-session")

app.use(session({
    secret: 'vet',
    resave: false,
    saveUninitialized: false
}))

app.use((req, res, next) => {
    res.locals.usuario = req.session?.usuario || null
    req.usuario = req.session?.usuario || null
    next()
})


const tutorRoutes = require("./routes/tutorRoutes.js")
const petRoutes = require("./routes/petRoutes.js")
const agendamentosRoutes = require("./routes/agendamentosRoutes.js")

app.use("/tutores", tutorRoutes)
app.use("/pets", petRoutes)
app.use("/agendamentos", agendamentosRoutes)

app.get("/", (req, res) => {
    res.render("index")
})

app.get("/login", (req, res) => {
    if (req.session.usuario) {
        req.session.destroy()
    }

    res.render("login")
})

const pool = require("./config/db.js")

;(
    async () => {
        try {
            await pool.getConnection()
            console.log("Banco foi conectado");

            app.listen(port, () => {
                console.log(`Servidor na porta: ${port}`)
                console.log(`Link: http://localhost:${port}`)
            })
        }
        catch (erro) {
            console.log("Erro ao conectar com o banco", erro)
            process.exit(1)
        }
    }
)()