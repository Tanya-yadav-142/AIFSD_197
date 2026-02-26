const fs=require('fs');

// //synchronisation
// fs.readFile("data.txt","utf8",(err,data)=>{
//     if(err){
//         console.log("error"+err.message);
//         return;
//     }
// });

//asynchronidsation
try{
    const data=fs.readFileSync("data.txt","utf8");
    console.log("file content "+data);
}catch(err){
    console.log("err"+err.message);
}

//write a file
fs.writeFileSync("code.txt","hello Coders! Welcome",(err)=>{
    if(err){
        console.log("error: "+err.message);
        return;
    }
    console.log("File writte");
});

//append
fs.appendFile("data.txt","\n New Employee added",(err)=>{
    if(err){
       
        return;
    }
    console.log("appeneded");
});

//delete
const fs=require("fs");
fs.unlink("data.txt",(err)=>{
    if(err){
       
        return;
    }
    console.log("deleted");
});

//making dir
fs.mkdir("employee",(err)=>{
    if(err) throw err;
    console.log("folder creatdted");
});