const { serverError } = require('../../handler/serverError');
const { successResponse } = require('../../handler/successResponse');
const Blog = require('./../../models/Blog');

module.exports = async (req, res) => {
    try {
        const blogId = req.params.blogId;
        
        await Blog.findByIdAndDelete(blogId);
        const blogs = await Blog.find({ user: req.user.id })
            .populate("user", "name email")
            .populate("user", "name email")
            .lean();
        
        // res.status(200).json({
        //     success: true,
        //     message: "Delete Successful",
        //     blogs
        // });
        successResponse(res, 200, blogs);
    } catch (error) {
        serverError(res, error);
    };
};