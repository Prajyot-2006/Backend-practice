const express = require('express');
const app = express();
const bcrypt = require('bcrypt');

// salt is a random string that is added to the password before hashing it. It helps to make the hash more secure and unique, even if two users have the same password.
let password = "Prajyot@2006";
let hash = "$2b$10$uwvfzKOYilSGB4U5bakaOOd2onHPFYHv7Uanw47A7FZR3ejK8O9Mm"; // this is hashed password which was generated in bcryptForEncryption02.js file
app.get('/' , function(req, res) {
    bcrypt.compare(password, hash, function(err, result) {
        console.log(result); // true if the password matches the hash, false otherwise
    });
});

app.listen('3000');