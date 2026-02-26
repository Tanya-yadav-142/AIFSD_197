const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

   if (req.url === "/read") {

    fs.readFile("empData.json", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("File not found");
        return;
      }

      //convert JSON string to js object
      const emp=JSON.parse(data);
      res.writeHead(200,{ "Content-Type": "application/json" });
      res.end(JSON.stringify(emp));
    });

  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Route not found");
  }

  

  // if(req.url==="/write-employee"){
  //   //json data
  //   const empData={
  //     id:101,
  //     name:"Shikha",
  //     department:"AI"
  //   };
  //   fs.writeFile(
  //     "empData.json",
  //   JSON.stringify(empData,null,2),(err)=>{
  //     if(err){
  //       res.writeHead(500,{"Content-Type":"text/plain"});
  //       res.end("Error");
  //       return;
  //     }
  //     res.writeHead(200, { "Content-Type": "application/json" });
  //     res.end(JSON.stringify({message:"Employee json data written success"}));
  //   });

  // }else{
  //       res.writeHead(404,{"Content-Type":"text/plain"});
  //       res.end("NOT found");
  // }





  // if (req.url === "/read-employee") {

  //   fs.readFile("employeeData.txt", "utf-8", (err, data) => {
  //     if (err) {
  //       res.writeHead(500, { "Content-Type": "text/plain" });
  //       res.end("File not found");
  //       return;
  //     }

  //     res.writeHead(200, { "Content-Type": "text/plain" });
  //     res.end(data);
  //   });

  // } else {
  //   res.writeHead(404, { "Content-Type": "text/plain" });
  //   res.end("Route not found");
  // }




//     if (req.url === "/read-employee") {

//     fs.readFile("empData.json", "utf-8", (err, data) => {
//       if (err) {
//         res.writeHead(500, { "Content-Type": "text/plain" });
//         res.end("File not found");
//         return;
//       }

//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(data);
//     });

//   } else {
//     res.writeHead(404, { "Content-Type": "text/plain" });
//     res.end("Route not found");
//   }
});

const PORT = 3000;
server.listen(PORT, () => {
   console.log(`Server is running on http://localhost:${PORT}/read`);
});