const express = require("express");
const path = require('path');

const router = express.Router();
const PORT = process.env.PORT || 3001;

const app = express();
app.use(express.static(path.resolve(__dirname, '../client/build')));

app.get('/api',(req,res)=>{
  res.json({message:'hello server is listing at port 3001'})
});
app.get('/services',(req,res)=>{
  res.json({object:'the services route has beeen found'});
})


app.use('/api',router);
app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});