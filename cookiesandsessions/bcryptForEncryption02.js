const express = require('express');
const app = express();
const bcrypt = require('bcrypt');

// salt is a random string that is added to the password before hashing it. It helps to make the hash more secure and unique, even if two users have the same password.

app.get('/' , function(req, res) {
    // to hash a password 
    bcrypt.genSalt(10, function(err, salt) {
        console.log(salt); // its a random string 
        bcrypt.hash("Prajyot@2006", salt, function(err, hash) {
            console.log(hash); // hashed password
        });
    });
});

app.listen('3000');