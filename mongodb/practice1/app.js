const express = require('express');
const app = express();

const userModel = require('./usermodel');
const { name } = require('ejs');  // not needed

app.get('/' , (req,res) => {
    res.send("hey");
})

app.get('/create' , async (req , res) => {
    let createduser = await userModel.create({
        name : "tom",
        username : "tom",
        email : "tom@gmail.com"
    })

    res.send(createduser);
})

app.get('/update', async (req, res) => {
    let updateduser = await userModel.findOneAndUpdate(
        { username: "harsh" },
        { name: '...' }
    )
    res.send(updateduser);
})

app.get("/read", async (req, res) => {
    let users = await userModel.find();
    res.send(users);
})

// read a specific user
app.get("/read", async (req, res) => {
    let users = await userModel.find({username: "harsh"});
    res.send(users);
})

app.get("/delete", async (req, res) => {
    let users = await userModel.findOneAndDelete({username: "harsh"});
    res.send(users);
})

app.listen(3000);