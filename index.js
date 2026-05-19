import express from "express"
import dotenv from 'dotenv'
dotenv.config({path:"./config/.env"})
import { router } from "./routes/urlRoutes.js"
import { dbconnect } from "./db/db.js"
const app=express()
app.use(express.json())
dbconnect()
app.use("/api/v1",router)




app.listen(8000,()=>{
    console.log("server is running")
})