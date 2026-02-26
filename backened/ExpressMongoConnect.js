const express=require("express");
const mongoose=require("mongoose");
const http = require("http");

const app=express();

mongoose.connect("mongodb+srv://tanyaaayadav2807_db_user:5SeXk2hzTyVZ87AU@cluster0.l5qqcrk.mongodb.net/?appName=Cluster0")
.then(()=>console.log("Connected to MongoDB"))
.catch(err=>console.log(err));

app.get("/",(req,res)=>{ //or we can use app.use
    res.send("MongoDB Server connect...");
});
const server = http.createServer(app);
app.listen(8000,()=>{ //or server.listen
    console.log("Server running on http://localhost:8000");
});