const { serverError } = require('../../handler/serverError');
const { successResponse } = require('../../handler/successResponse');
const Blog = require('./../../models/Blog');

module.exports = async(req, res) => {
    try {

        const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
        const skip = (page - 1) * limit;
        
        const totalBlogs = await Blog.countDocuments();

        const blogs = await Blog.find()
            .populate("user", "name email") // blog author lay pr
            .populate("comment.user", "name email")// comment owner lay par
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 })
            .lean();
        const pagination = {
            totalBlogs,
            totalPages: Math.ceil(totalBlogs / limit),
            currentPage: page,
        }
    //     res.status(200).json({
    //         success: true,
    //         message: "Blogs Ejection is successful",
    //         blogs,
    //         pagination: {
    //     totalBlogs,
    //     totalPages: Math.ceil(totalBlogs / limit),
    //     currentPage: page,
    //   },
        //     });
        
        successResponse(res, 200, blogs, pagination);
            
    } catch (error) {
        serverError(res, error);
    }
}