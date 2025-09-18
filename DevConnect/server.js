// require ('dotenv').config({path: './env'})
import connectDB  from "./db/db.js";
import dotenv from "dotenv"
import {app} from './app.js'

dotenv.config({
 path: './.env'
})

connectDB()
.then(()=>{
    app.listen(process.env.PORT||8000, ()=>{
        console.log(`Server Is Running On ${process.env.PORT}`)
    })
})
.catch((err)=>{
    console.log("MongoDB connection Failed !!! ",err)
})



// import express from 'express'
// const app = express()
// ;(async ()  => {
//     try {
//        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)

//        app.on("error",() => {
//         console.log("Error" ,error);
//         throw error
//        })

//       app.listen(process.env.PORT , () => {
//         console.log(`App Is Listening On ${process.env.PORT}`);
//       })

//     } catch (error) {
//         console.error("Error :",error)
//         throw error
//     }
// })()