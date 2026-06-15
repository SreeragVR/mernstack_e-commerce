const express = require('express')
const products = require('./routes/products')
const auth = require('./routes/auth')
const errorMiddleware = require('./middlewares/error')
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set('query parser', 'extended');

app.use('/api/v1',products)
app.use('/api/v1',auth)

app.use(errorMiddleware)

module.exports = app