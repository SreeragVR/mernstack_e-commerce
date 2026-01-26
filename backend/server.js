require('./utils/processhandlerError')()
const app = require('./app')
const dotenv = require('dotenv')
const connectDatabase = require('./config/database')

dotenv.config({path:"./backend/.env"})


const startServer = async ()=>{
    try {
        await connectDatabase()
        const PORT = process.env.PORT || 5000
        app.listen(PORT,()=>{
            console.log(`Server is running on Port: ${PORT} in ${process.env.NODE_ENV || 'development'} mode`)
        })
    } catch (error) {
        console.error('server failed to start',error.message)
        process.exit(1)
    }
}

startServer()