const { serverError } = require("../handler/serverError");
const { successResponse } = require("../handler/successResponse");
const Blog = require("../models/Blog");

exports.getBlog = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 12;
        const skip = (page - 1) * limit;
        const totalBlogs = await Blog.countDocuments();
        
        const blogs = await Blog.find()
            .populate("user", "name email")
            .populate("comment.user", "name email")
            .skip(skip)
            .limit(limit)
            .sort({ createAt: -1 })
            .lean()

        const pagination = {
            totalBlogs,
            totalPages: Math.cell(totalBlogs / limit),
            currentPage: page,
        }
        
        successResponse(res, 200, blogs, pagination);

    } catch (error) {
        serverError(res, error);
    }
};

exports.createBlog = async (req, res) => {
    try {
        if (req.files && req.files.length > 3) {
            return res.status(400).json({
                success: false,
                message: "Max 3 images allowed"
            })
        }
    } catch (error) {
        serverError(res, error);
    }
}