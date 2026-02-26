const express=require("express");
const path=require("path");
const app = express();

app.get("/", (req,res) =>{ // '/' iski vjh se endpoint nhi dalna pdta, like /read etc
    res.send("First Express Server."); //res.send in express, and res.end in node
});

app.get("/", (req,res)=>{
    res.send("Again server with same endpoint");
});
//same endpoints k 2 diye h means phla wla chalega - First Express Server print hoga

app.get("/file",(req,res)=>{
    res.sendFile(path.join(__dirname,"first.html")); //or any other file if you want, like data.json as well
});

app.get("/contact",(req,res)=>{
    res.json({name:"Vanshika", email:"xyz@gmail.com",phone:"123"});
});


app.post("/add",(req,res)=>{
    res.send("Info submitted success.");
})
app.put("/update",(req,res)=>{
    res.send("Info updated success.");
});
app.delete("/del",(req,res)=>{
    res.send("Info deleted success.");
});

//post, put, delete browser se nhi krskte only get req, so yha we will use postman, thunderclient api

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
})

