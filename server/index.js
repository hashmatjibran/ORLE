const express = require("express");
const bodyParser = require('body-parser');
const Razorpay = require('razorpay');

const path = require('path');
const fs = require('fs');

const router = express.Router();
const PORT = process.env.PORT || 3001;

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended:true}))
app.use(express.static(path.resolve(__dirname, '../client/build')));

app.get('/api',(req,res)=>{
  res.json({message:'hello server is listing at port 3001'})
});
app.get('/services',(req,res)=>{
  res.json({object:'the services route has beeen found'});
})
app.get('/',(req , res)=>{
  res.render('index.html')
});


app.use('/api',router);


const razorpayInstance = new Razorpay({
  key_id:'rzp_test_ZwemLiJwf2J4OL',
  key_secret:'fnPLB0pyWqSFDaLqIhzeCawu'
});

const readData = ()=>{
  if (fs.existsSync('orders.json')) {
    const data = fs.readFileSync('orders.json');
    return JSON.parse(data);
    
  }
  return [];
}

const writeData =(data)=>{

fs.writeFileSync('orders.json',JSON.stringify(data,null,2));
}

if (!fs.existsSync('orders.json')) {
  writeData([]);
  
}

app.post('/create-orders', async(req,res)=>{
  try {
    
    const {amount, currency , receipt , notes} = req.body;

    const options = {
      amount:amount*100,
      currency,
      receipt,
      notes,
    };

    const order = await razorpayInstance.orders.create(options);

    const orders = readData()
    orders.push({
      order_id : order.id,
      amount : order.amount,
      currency : order.currency,
      receipt : order.receipt,
      status : 'created',
    });

    writeData(orders);
    res.json(order);


  } catch (error) {
    console.log(error);
    res.status(500).send('error creating order')
    
  }
});

app.post('/paymentSuccess',(req , res)=>{
  res.sendFile(path.join(__dirname,'success.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});
