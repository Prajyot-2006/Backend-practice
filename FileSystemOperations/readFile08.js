const fs = require('fs');
fs.readFile("manifestation.txt" , function(err , data) {
    if(err) console.log(err);
    else console.log(data.toString());  // converts the Buffer into readable text.
})