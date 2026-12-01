const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.urlencoded({extended : true}));
console.log(__dirname);
app.use(express.static(path.join(__dirname, 'public')));   // iski jagah pura path ayega
app.set('view engine','ejs');

app.get('/' , function(req,res){  // for this route u are rendering index.ejs file
    res.render("index.ejs");
});

app.listen(3000 , function(){
    console.log("server is running , this is callback fn");
})