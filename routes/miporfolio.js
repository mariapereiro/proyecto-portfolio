const express = require("express")
const router= express.Router()

const secciones = require('./secciones.json');
const datosMaria = require('./maria.json');
const datosMarta = require('./marta.json');
const datosMyriam = require('./myriam.json');


router.get("/maria", (req, res)=>{
    res.render('mariaPorfolio', { 
        layout: 'miporfolio', 
        maria: datosMaria[0],
        secciones: secciones[0]
    });
});

router.get("/marta", (req, res)=>{
    res.render('martaPorfolio', { 
        layout: 'miporfolio', 
        marta: datosMarta[0],
        secciones: secciones[0]
    });
})

router.get("/myriam", (req, res)=>{
    res.render('myriamPorfolio', { 
        layout: 'miporfolio',
        myriam: datosMyriam[0],
        secciones: secciones[0]
    
    });
})

module.exports=router