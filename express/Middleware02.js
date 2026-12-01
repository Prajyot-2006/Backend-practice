const express = require("express");
const app = express();
app.use(function(req , res , next) {
    console.log("middleware 1st");
    next();
})
app.use(function(req,res,next) {
    console.log("middleware 2nd")
    next();
})
app.get("/" , function(req,res) {
    res.send("paneer tikka");
})
app.listen(1234);

// we can create as many middleware fn as we want right now we have created only 1 so we can even create 10-15 middleware functions