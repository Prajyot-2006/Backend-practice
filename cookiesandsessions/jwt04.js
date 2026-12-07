const express = require('express');
const app = express();
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
app.use(cookieParser());

app.get('/' , function(req, res) {
    let token = jwt.sign({email : "prajyotjore06@gmail.com"} , "secret");
    res.cookie("token" , token);
    res.send("cookie is set");
})

app.get('/read' , function(req, res) {
    let token = req.cookies.token;
    let data = jwt.verify(token, "secret");    // it checks whether a JWT token is valid using the secret key.
    console.log(data);
    res.send(data);
})

app.listen('3000');