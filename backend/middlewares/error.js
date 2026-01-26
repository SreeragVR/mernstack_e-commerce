const ErrorHandler = require("../utils/errorHandler")

module.exports = (err,req,res,next) =>{
    if(process.env.NODE_ENV == 'development'){
        res.status(err.statusCode || 500).json({
        success:false,
        message:err.message || 'Internal Server Error....!!',
        stack :err.stack,
        err
    })
    }
    if(process.env.NODE_ENV == 'production'){
        let error = err
        if(error.name === 'ValidationError'){
            const message = Object.values(error.errors)
            .map(value => value.message)
            .join(' , ')
            error = new ErrorHandler(message,400)
        }

        if(error.name === 'CastError'){
            error = new ErrorHandler(`Resource Not Found: ${error.path}`,400)
        }

        if(error.code === 11000){
                const field = Object.keys(error.keyValue)[0]
                const message = `Duplicate ${field} entered`
                error = new ErrorHandler(message, 400);
        }

        res.status(error.statusCode || 500).json({
        success:false,
        message:error.message || 'Internal Server Error....!!',
    })
    }
}