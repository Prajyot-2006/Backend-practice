const mongoose = require("mongoose");

const postSchema = mongoose.Schema({
    user: {  // basically user id is stored in this field, so that we can know which user has created which post and reference is made to user model
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    date: {
        type: Date,
        default: Date.now
    },
    content: String,
    likes: [
        {type: mongoose.Schema.Types.ObjectId, ref: "user"}
    ]
});

module.exports = mongoose.model("post", postSchema);