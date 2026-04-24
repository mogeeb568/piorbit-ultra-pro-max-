Pi.init({version:"2.0"});
let username="";

async function login(){
 const u=await Pi.authenticate(["username"]);
 username=u.user.username;
 load();
}

async function load(){
 const r=await fetch("/api/user/"+username);
 const d=await r.json();
 document.getElementById("balance").innerText=d.balance+" Pi";
}

async function pay(){
 await Pi.createPayment({amount:0.01,memo:"upgrade",metadata:{}},{
 onReadyForServerCompletion:(id,txid)=>{
 fetch("/api/complete-payment",{
 method:"POST",
 headers:{"Content-Type":"application/json"},
 body:JSON.stringify({username,txid,amount:0.01})
 }).then(load);
 }
 });
}
