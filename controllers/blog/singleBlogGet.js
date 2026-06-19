const { serverError } = require('../../handler/serverError');
const { successResponse } = require('../../handler/successResponse');
const Blog = require('./../../models/Blog');

exports.singleBlog = async (req, res) => {
    try {
        const blogID = req.params.blogId;

        const targetBlog = await Blog.findById(blogID)
            .populate("user", "name email")
            .populate("comment.user", "name email")
            .lean();
        
        if (!targetBlog) return res.status(404).json({
            success: false,
            message: "blog is not found"
        });

        // res.status(200).json({
        //     success: true,
        //     message: "Here is blog you find",
        //     targetBlog
        // });
        successResponse(res, 200, targetBlog);
        
    } catch (error) {
        serverError(res, error);
    }
};
