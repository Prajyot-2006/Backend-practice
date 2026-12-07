const express = require('express');
const userModel = require('./models/user');
const postModel = require('./models/post');
const app = express();

app.get("/", function (req, res) {
    res.send("hey");
})

app.get("/create", async function (req, res) {
    let user = await userModel.create({
        username: "prajyot",
        age: 25,
        email: "prajyot@gmail.com"
    });

    res.send(user);
})

app.get("/post/create", async function (req, res) {
    let post = await postModel.create({
        postdata: "hello saare log kaise ho",
        user: "6b14e43448f7bdfa48eedacf"
    })

    let user = await userModel.findById(post.user);
    user.posts.push(post._id);
    await user.save();
    res.send({post , user});
})

app.listen(3000);