const fs = require('fs');
fs.appendFile("manifestation.txt" , "yes thats gonna happen" , function(err) {
    if(err) console.log(err);
    else console.log("done");
})