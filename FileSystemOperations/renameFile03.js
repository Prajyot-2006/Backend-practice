const fs = require('fs');
fs.rename("tp.txt" , "renamed.txt" , function(err) {
    if(err) console.log(err);
    else console.log("done");
})