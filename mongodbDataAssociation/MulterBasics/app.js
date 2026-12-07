const express = require('express');
const app = express();
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const multer = require('multer');
const crypto = require('crypto');
const path = require('path');

// disk storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/images/uploads')
    },
    filename: function (req, file, cb) {
        crypto.randomBytes(12, function (err, bytes) {
            const fn = bytes.toString("hex") + path.extname(file.originalname); 
            cb(null, fn);
        })
    }
})

app.get('/' , async (req , res) => {
    res.send("home page")
})

app.get('/test', async (req, res) => {
    res.render("test");
});

const upload = multer({ storage: storage });

app.post('/upload', upload.single('image'), async (req, res) => {
    console.log("This is text field info : " , req.body);  // req.body will contain the text fields of the form
    console.log("This is file uploaded info : " , req.file);  // req.file will contain the file uploaded by the user
    res.send("file uploaded");  
})

app.listen(3000);