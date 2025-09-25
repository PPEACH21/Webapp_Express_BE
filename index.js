const express = require('express')
const bodyParser = require('body-parser')
require('dotenv').config();

const productRoutes = require('./routes/products');

const app = express()
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:false}))
const port = process.env.PORT || 3000

//setCORS
app.use((req,res,next)=>{
  res.setHeader("Access-Control-Allow-Origin","*")
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type,Accept,Authorization",
  )
  res.setHeader(
    "Access-Control-Allow-Methods","GET,POST,PUT,DELETE"
  )
  next()
})

app.get('/', (req, res) => {
  res.send('Hello World!')
})

//Use product Routes
app.use("/api/products",productRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
