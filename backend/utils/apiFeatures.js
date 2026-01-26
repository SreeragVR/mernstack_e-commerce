const { json } = require("express")

class APIFeatures{
    constructor(query,queryStr){
        this.query = query
        this.queryStr = queryStr
    }

    search(){
        const keyword = this.queryStr.keyword ? {
            name:{
                $regex : this.queryStr.keyword,
                $options :'i'
            } 
        }: {}

        this.query.find({...keyword})
        return this
    }
    
    filter(){
        const filterStr = {...this.queryStr}
        const removeFields = ['keyword','limit','page'] 

        removeFields.forEach(field => delete filterStr[field])
        let queryStr = JSON.stringify(filterStr)
        queryStr = queryStr.replace(
            /\b(gt|gte|lt|lte)\b/g,
             match => `$${match}`
            )
        this.query.find(JSON.parse(queryStr))
        console.log(JSON.parse(queryStr));
        
        return this
    }

    pagination(resPerPage){
        const correntPage = Number(this.queryStr.page) || 1
        const skip = resPerPage * (correntPage - 1)
        this.query.limit(resPerPage).skip(skip)
        return this
    }
}

module.exports = APIFeatures