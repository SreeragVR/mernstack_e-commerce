const catchAsyncError = require("../middlewares/catchAsyncError");
const productModel = require("../models/productModel");
const APIFeatures = require("../utils/apiFeatures");
const ErrorHandler = require('../utils/errorHandler');


// GET ALL PRODUCTS - /api/v1/products
const getProducts = async (req,res,next)=>{
    try {
        const resPerPage = 2
        const apiFeatures = new APIFeatures (productModel.find(),req.query).search().filter().pagination(resPerPage)

        const products = await apiFeatures.query
        res.status(200).json({
        status : true,
        message: products.length ? 'Product fetched successfully':'No product found!',
        count : products.length,
        products
    })
    } catch (error) {
        next(error)
    }
}

// CREATE NEW PRODUCT - /api/v1/products/new
const newProduct = catchAsyncError(async(req,res,next)=>{
        const product = await productModel.create(req.body)
        console.log(product)
        res.status(201).json({status:true,product})
})

// GET SINGLE PRODUCT - /api/v1/product/id:
const singleProduct = async(req,res,next)=>{
    try {
        const product = await productModel.findById(req.params.id)
        if(!product){
            return next(new ErrorHandler('Product Not Found..!!',404)) 
        }
        res.status(200).json({
            success:true,
            message:'Product fetched successfully',
            product
        })
    } catch (error) {
        next(error)
    }
}

// UPDATE PRODUCT - /api/v1/product/id:
const updateProduct = async(req,res,next)=>{
    try {
        const product = await productModel.findByIdAndUpdate(req.params.id,req.body,{
            new:true,
            runValidators:true
        })
        
        if(!product){
            return res.status(404).json({
                success:false,
                message:'Product Not Found !!'
            })
        }
        
        res.status(200).json({
            success:true,
            message:'Product update successfully',
            product
        })
    } catch (error) {
        next(error)
    }
}

// DELET PRODUCT - /api/v1/product/id:
const deleteProduct = async(req,res,next)=>{
    try {
        const product = await productModel.findByIdAndDelete(req.params.id)
        if(!product){
            return res.status(404).json({
                success:false,
                message:'Product Not Found !!'
            })
        }
        res.status(200).json({
            success:true,
            message:'Product delete successfully',
            product
        })
    } catch (error) {
        next(error)
    }
}

module.exports = {
    getProducts,
    newProduct,
    singleProduct,
    updateProduct,
    deleteProduct
}