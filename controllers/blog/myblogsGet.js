const { serverError } = require('../../handler/serverError');
const { successResponse } = require('../../handler/successResponse');
const Blog = require('./../../models/Blog');

exports.myBlogsGet = async (req, res) => {
    try {

        
        const myBlogs = await Blog.find({ user: req.user.id })
            .populate("user", "name email")
            .populate("user", "name email")
            .sort({ createdAt: -1 })
            .lean();
        
        if (!myBlogs) return res.status(404).json({ success: false, message: "My Blog is empty." });

        // res.status(200).json({
        //     success: true,
        //     message: "Your Blogs are here.",
        //     myBlogs
        // });
        successResponse(res, 200, myBlogs);

    } catch (error) {
        // res.status(500).json({
        //     success: false,
        //     message: "Internal Server Error",
        //     error: error.message
        // });
        serverError(res, error);
    }
};