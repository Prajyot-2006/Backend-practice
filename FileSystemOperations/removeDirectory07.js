// If the folder contains files, fs.rmdir() won't delete it.
// Use recursive: true to delete the folder and its contents.
const fs = require('fs');

fs.rm('./folder', { recursive: true }, function(err) {
    if(err) console.log(err);
    else console.log("done");
});