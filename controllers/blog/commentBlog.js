const { serverError } = require('../../handler/serverError');
const { successResponse } = require('../../handler/successResponse');
const Blog = require('./../../models/Blog');


module.exports = async (req, res) => {
    try {
        const blogID = req.params.blogId;
        const targetBlog = await Blog.findById(blogID);
        if (!targetBlog) return res.status(404).json({
            success: false,
            message: "blog is not found"
        });

        const { text } = req.body;
        if (!text) return res.status(400).json({
            success: false,
            message: "Text are required."
        });


        targetBlog.comment.push({user: req.user.id, text:text});
        await targetBlog.save();

        // console.log(targetBlog, "targetblog");

        const commentedBlog = await Blog.findById(targetBlog._id)
            .populate("user", "name email")
            .populate("comment.user", "name email")
            .lean();

        // res.status(200).json({
        //     success: true,
        //     message: "Comment is Successful",
        //     commentedBlog
        // });
        successResponse(res, 200, commentedBlog);

    } catch (error) {
        // res.status(404).json({
        //     success: false,
        //     message: "Internal server error",
        //     error: error.message
        // });
        serverError(res, error);
    }
}