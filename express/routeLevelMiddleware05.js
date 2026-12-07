const express = require('express');
const app = express();

function isLoggedIn(req, res, next) {
    console.log("Checking login...");
    next();
}

app.get('/profile', isLoggedIn, function(req, res) {
    res.send("Welcome to profile , check console in terminal");
});

app.listen(3000);