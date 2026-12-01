const fs = require('fs');
fs.copyFile("manifestation.txt" , "copiedFile.txt" , function(err) {
    if(err) console.log(err);
    else console.log("done");
})