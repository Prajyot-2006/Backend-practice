const express = require('express');
const app = express();
app.use(function(req,res,next){
    console.log("pass");
    next();
})
app.get('/' , function(req,res){  // static route
    res.send("chal raha hai");
})
app.get('/profile/:username' , function(req,res){   // dynamic route
    res.send(req.params.username);
})
app.get('/profile/:username/:id' , function(req,res){  // make frontend backend notes for this concept frontend se tune uname id dala aur vo backend me gaya and for response backend se data rontend me aya using req.params.username 
    res.send(req.params.username + " and " + req.params.id);
})
app.listen(3000);