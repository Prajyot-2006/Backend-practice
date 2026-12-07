const express = require('express');
const app = express();
const userModel = require('./models/user');
const postModel = require('./models/post');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const path = require("path")
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, "public")));
const upload = require('./config/multerconfig');



app.get('/', (req, res) => {
    res.render("index.ejs");
});

app.post('/register', async (req, res) => {
    let {email, password, username, name, age} = req.body;

    let user = await userModel.findOne({email});
    if(user) return res.status(500).send("User already registered");

    bcrypt.genSalt(10, (err, salt) => {  // storing password in database in hashed format
        bcrypt.hash(password, salt, async (err, hash) => {
            let user = await userModel.create({
                username : username,
                email : email,
                age : age,
                name : name,
                password: hash
            })
            let token = jwt.sign({email: email, userid: user._id}, "shhhh");
            res.cookie("token", token);
            res.send("registered");
        })
    })
});

app.get('/login', (req, res) => {
    res.render("login.ejs");
});

app.post('/login', async (req, res) => {
    let {email, password} = req.body;

    let user = await userModel.findOne({email});
    if(!user) return res.status(500).send("User not found");  // if user not found then return error
    bcrypt.compare(password, user.password, function (err, result) {  // if user hai toh password match karna hai
        if(result) {  // agar password match ho gaya toh token generate karna hai aur cookie mein store karna hai
            let token = jwt.sign({email: email, userid: user._id}, "shhhh");
            res.cookie("token", token);
            res.status(200).redirect("/profile");
        }
        else res.redirect("/login");
    })

});

app.get('/logout', (req, res) => {
    res.cookie("token", "");
    res.redirect("/login");
});

app.get('/profile', isLoggedIn, async (req, res) => {  // perfect example of middleware, isLoggedIn is a middleware function which will check if user is logged in or not then only it will allow to access the profile page otherwise it will redirect to login page
    // console.log(req);
    //console.log(req.user);
    let user = await userModel.findOne({email: req.user.email}).populate("posts");
    console.log(user);
    res.render("profile" , {user});
});

function isLoggedIn(req, res, next) {
    if (req.cookies.token === "") res.redirect("/login");
    else {
        let data = jwt.verify(req.cookies.token, "shhhh");
        req.user = data;
        next();
    }
}

app.post('/post', isLoggedIn, async (req, res) => {  // perfect example of middleware, isLoggedIn is a middleware function which will check if user is logged in or not then only it will allow to access the profile page otherwise it will redirect to login page
    let user = await userModel.findOne({email: req.user.email});
    let post = await postModel.create({
        userId: user._id,
        content: req.body.content
    })
    user.posts.push(post._id);
    await user.save();
    res.redirect("/profile");
});

app.get('/like/:postId', isLoggedIn, async (req, res) => {
    let post = await postModel.findById(req.params.postId).populate("user");
    if(post.likes.indexOf(req.user.userid) === -1) {
        post.likes.push(req.user.userid);
    }
    else {
        post.likes.splice(post.likes.indexOf(req.user.userid), 1);
    }
    await post.save();
    res.redirect("/profile");
});
 
app.get('/edit/:postId', isLoggedIn, async (req, res) => {
    let post = await postModel.findById(req.params.postId).populate("user");
    res.render("edit", {post});
});

app.post('/update/:postId', isLoggedIn, async (req, res) => {
    let post = await postModel.findByIdAndUpdate(req.params.postId, { content: req.body.content })
    res.redirect("/profile");
});

app.get('/profile/upload' , (req,res) => {
    res.render("profileupload")
})

app.post("/upload", isLoggedIn, upload.single("image"), async (req, res) => {
    let user = await userModel.findOne({email: req.user.email});
    user.profilePic = req.file.filename;
    await user.save()
    res.redirect('/profile')
});

app.listen(3000);