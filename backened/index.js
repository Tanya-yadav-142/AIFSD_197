const express=require('express');

const app = express();
let port=8080;

app.get('/home/:id', (req, res) => {
  let {id}=req.params;
  //req.params gives object as output
  res.send('Hello World'+id);
})

//

app.listen(port, () => {
  console.log('Server is running on http://localhost:'+port)
})