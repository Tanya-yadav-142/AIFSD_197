//without callback

// function getBook(){
//     setTimeout(()=>{
//         return "Math Book";
//     },2000);
// }

// let book=getBook();
// console.log(book);
//will give undifined as book mili hi nahi naam kaise de


//with callback
//call back as argu pass krte h to other function
//we do not call it directly we call it using other function

function getBook(callback){
    setTimeout(()=>{
        callback("Math Book");
    },2000);
}

function getAuthor(book,callback){
    setTimeout(()=>{
        callback("author");
    },2000);
}

function getpublisher(author,callback){
     setTimeout(()=>{
        callback("pubisher");
    },2000);
}


getBook(function(book){
    console.log(book);
    getAuthor(book,function(author){
        console.log(author);
        getpublisher(author,function(publisher){
            console.log(publisher);
        });
    });
});


//function= anonymous fn y keh rha h jb bhi getbook ko book mile tbh mughe lake dede m usse print kradunga
// getBook(function(book){
//     console.log(book);
// });






