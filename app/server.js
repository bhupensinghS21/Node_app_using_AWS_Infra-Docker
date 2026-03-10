const express = require("express");
const os = require("os");

const app = express();
const port = 5000;

app.get("/", (req,res)=>{
res.send(`Hello from EC2 Instance: ${os.hostname()}`);
});

app.get("/health",(req,res)=>{
res.send("OK");
});

app.listen(port,"0.0.0.0",()=>{
console.log("Server running");
});
