// file system , jo bhi node ki power hai vo is fs me ayegi , we can perform all operations here 
const fs = require('fs');
fs.writeFile("manifestation.txt" , "hi i am gonna crack salesforce" , function(err) {
    if(err) console.log(err);
    else console.log("done");
})
