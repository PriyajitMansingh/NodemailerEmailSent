import express from "express"
import { sendEmail } from "./controller.js"

const app=express()

app.get("/",(req,res)=>{
    res.send(" i am server")
})

app.get("/sendemail",sendEmail)

app.listen(5000,()=>{
    console.log("i am listening")
})