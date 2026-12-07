const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/mongopractice');

const userSchema = mongoose.Schema({  // gives structure to the data
    name : String,
    username : String,
    email : String
})

module.exports = mongoose.model("user" , userSchema);  // exporting this to other files so that we can use it in other files
