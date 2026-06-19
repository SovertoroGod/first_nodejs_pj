const mongoose = require('mongoose');


const commentSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    text: { type: String, require: true }
}, { timestamps: true });


const blogSchema = mongoose.Schema({
    title: { type: String, required: true },
    detail: { type: String, required: true },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    images: [{ type: String }],
    comment: [commentSchema],
}, { timestamps: true });


module.exports = mongoose.model("Blog", blogSchema);
