const mysql = require('mysql');
require('dotenv').config();

const con = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
})

con.connect(function(err){
    if(err){
        console.error("ERROR CONNECTING TO DATABASE : ",err);
        return
    }

    console.log("DATABASE CONNECTED")
})
module.exports = con;