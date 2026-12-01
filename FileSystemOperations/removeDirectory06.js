const fs = require('fs');
fs.rmdir('./folder' , function(err) {
    if(err) console.log(err);
    else console.log("done");
})