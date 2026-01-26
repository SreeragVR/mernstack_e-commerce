const express = require('express')
const products = require('./routes/products')
const errorMiddleware = require('./middlewares/error')
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set('query parser', 'extended');

app.use('/api/v1',products)

app.use(errorMiddleware)

module.exports = app