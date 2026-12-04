const express =require("express")
const exphbs =require("express-handlebars")

const app = express()

const datosHome = require('./routes/home.json');
 const datosMaria = require('./routes/maria.json');
const datosMarta = require('./routes/marta.json');
const datosMyriam = require('./routes/myriam.json');

app.engine("handlebars",exphbs.engine())
app.set("view engine", "handlebars")

app.get("/", (req,res)=>{
    res.render("home", {
        homeMarta: datosHome[0],
        homeMyriam: datosHome[1],
        homeMaria: datosHome[2],
        maria: datosMaria[0],
        marta: datosMarta[0],
        myriam: datosMyriam[0]
    })
})


app.use(express.static("public"))

const miporfolio = require("./routes/miporfolio");
app.use("/", miporfolio);



app.listen(3000)
