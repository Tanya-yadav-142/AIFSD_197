const path=require("path");

const filePath=path.join(__dirname,"files","abcd.txt");
console.log(filePath);

// const filePath=path.join(__dirname,"..","..","file","abcd.txt");
// console.log(filePath);

console.log(path.basename(filePath));
console.log(path.extname("emp.pdf"));
console.log(path.resolve("file","data.txt"));