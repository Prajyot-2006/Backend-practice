const express = require('express');
const app = express();
app.use(function(req,res,next){
    console.log("middleware is stuck , site is still loading , call the next fn to make it work");
})
app.get('/' , function(req,res){
    res.send("middle ware got stuck");
})
app.listen(3000);