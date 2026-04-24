const express=require('express');
const app=express();
app.use(express.json());
app.use(express.static('public'));

let db={};

app.post('/api/complete-payment',(req,res)=>{
 const {username,txid,amount}=req.body;
 if(!txid) return res.status(400).send("No txid");
 if(!db[username]) db[username]={balance:0};
 db[username].balance+=amount;
 console.log("Verified:",txid);
 res.send({success:true});
});

app.get('/api/user/:u',(req,res)=>{
 if(!db[req.params.u]) db[req.params.u]={balance:0};
 res.json(db[req.params.u]);
});

app.listen(3000,()=>console.log("Server running"));
