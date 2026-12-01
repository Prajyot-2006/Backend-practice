const express = require('express');
const app = express();

app.get("/", function(req , res){
    res.send("panner and naan");
})

app.get("/profile", function(req,res){
    res.send("falooda with icecream");
})

app.listen(3000);