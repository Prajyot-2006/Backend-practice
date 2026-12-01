const fs = require('fs');
fs.unlink("temp.txt" , function(err) {  // this temp file was created but later on it gets deleted
    if(err) console.log(err);
    else console.log("done");
})