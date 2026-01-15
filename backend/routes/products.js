const express = require('express')
const {
    getProducts ,
    newProduct, 
    singleProduct, 
    updateProduct,
    deleteProduct
                    } = require('../controller/productController')
const router = express.Router()

router.get('/products',getProducts)
router.post('/product/new',newProduct)
router.get('/product/:id',singleProduct)
router.put('/product/:id',updateProduct)
router.delete('/product/:id',deleteProduct)

module.exports = router