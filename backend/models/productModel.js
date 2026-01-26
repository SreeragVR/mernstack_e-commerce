const mongoose = require('mongoose')

const productScheema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please enter product name"],
        trim:true,
        maxLength:[50,"Product name cannot exceed 50 characters"],
        unique:true
    },
    price:{
        type:Number,
        default:0.00
    },
    description:{
        type:String,
        required:[true,"Please enter product description"]
    },
    rating:{
        type:String,
        default:0
    },
    images:[
        {
            image:{
                type:String,
                required:true
            }
        }
    ],
    category:{
        type:String,
        required:[true,"Please enter product category"],
        enum:{
            values:[
                'Electronics',
                'Clothes/Shoes',
                'Food',
                'Book',
                'Sports',
                'Beauty/Health'
            ],
            message:"Please select correct category"
        }
    },
    seller:{
        type:String,
        required:[true,"Please enter product seller"]
    },
    stocks:{
        type:Number,
        required:[true, "Please enter product stock"],
        maxLength:[50,"product stocks cannot exceed 50"]
    },
    numberOfReviews:{
        type:Number,
        default:0
    },
    reviews:[
        {
            name:{
                type:String,
                required:true
            },
            rating:{
                type:String,
                required:true
            },
            comment:{
                type:String,
                required:true
            }
        }
    ],
    createdAt:{
        type:Date,
        default:Date.now()
    }
})

module.exports = mongoose.model('product',productScheema)