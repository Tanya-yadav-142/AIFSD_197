const crypto = require("crypto");

const password="pass123";
const hash = crypto.createHash("sha256").update(password).digest("hex");
console.log("Hashed Password:",hash);
console.log("Og Password:",password);


//forgot pass,em id verification
const token=crypto.randomBytes(16).toString("hex");
console.log("Reset link:",token);


crypto.scrypt("password123","salt",64,(err,derivedKey)=>{
    if(!err){
        console.log("Derived key:",derivedKey.toString("hex"));
    }
});