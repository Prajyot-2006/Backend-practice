const express = require("express");
const app = express();
app.use(function(req,res,next){   // 1st MW
    console.log("middle ware chalu hai");
    next();
})
app.use(function(req, res, next) {      // 2nd MW
    next(new Error("Something went wrong!"));  // this mw will call next fn and throws this error
});
app.use(function(err , req , res , next) {
    console.log(err.stack);
    res.status(500).send("Something broke!")
})

app.get('/' , function(req,res){
    res.send("hello");
})

app.listen(3000);