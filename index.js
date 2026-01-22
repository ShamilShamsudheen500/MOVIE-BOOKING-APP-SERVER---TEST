const express =require('express')
require('dotenv').config()
const cors=require('cors')
require('./config/connection')
const router = require('./routes/router')

const movieServer=express()


movieServer.use(cors())
movieServer.use(express.json())
movieServer.use(router)

const PORT= 3000 || process.env.PORT

movieServer.listen(PORT,()=>{
    console.log(`Server started at port: ${PORT}`);
    
})

movieServer.get('/',(req,res)=>{
    res.status(200).send(`<h1 style="color:green;">Server started at port: ${PORT}</h1>`)
})