require('dotenv').config();
const express =require("express");
const app =express();

app.get("/",(req,res)=>{
    res.send("Hola mundo 2026.1.2.3");
})
const PORT=process.env.PORT || 300|;

app.listen(PORT,()=>console.log('http://localhost:${PORT}'));
