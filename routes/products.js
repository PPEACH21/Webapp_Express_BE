const express = require('express')
const router = express.Router()
const db=require('../db');

router.get('/',(req,res)=>{
    db.query("SELETE * FROM product",(err,result)=>{
        if(err){
            console.error(err)
            return res.status(500).send("Error retrieving")
        }
        res.json(result);
    })
    res.send("Product GET API")
})


module.exports = router;