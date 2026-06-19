    // const { serverError } = require('../../handler/serverError');
    // const { successResponse } = require('../../handler/successResponse');
    // const Blog = require('./../../models/Blog');
    // const User = require('./../../models/User');

    // module.exports = async (req, res) => {
    //     try {
    //         const blogID = req.params.blogId;
    //         const { title, detail } = req.body;

    //         const targetBlog = await Blog.findById(blogID);
    //         // console.log(targetBlog);
    //         if (!targetBlog) {
    //             return res.status(404).json({
    //                 success: false,
    //                 message: "Blog is not found"
    //             });
    //         }

    //         if (targetBlog.user.toString() !== req.user.id) {
    //             return res.status(403).json({
    //                 success: false,
    //                 message: "You are not allowed to edit this blog"
    //             });
    //         }

    //         targetBlog.title = title || targetBlog.title;
    //         targetBlog.detail = detail || targetBlog.detail;
    //         // await targetBlog.save();

    //         await targetBlog.save();
    //         console.log(targetBlog.id, "from backend edit")
    //         const updatedBlog = await Blog.findById(targetBlog.id)
    //             .populate("user", "name email")
    //             .populate("comment.user", "name email")
    //             .lean();

    //         // res.status(200).json({
    //         //     success: true,
    //         //     message: "Blog updated successfully",
    //         //     blog: updatedBlog
    //         // });
    //         // const blog = updatedBlog;
    //         console.log(updatedBlog,"updatedBLog from back")
    //         successResponse(res, 200, updatedBlog);
    //     } catch (error) {
    //         serverError(res, error);
    //     }
    // };

    const { serverError } = require('../../handler/serverError');
const { successResponse } = require('../../handler/successResponse');
const Blog = require('./../../models/Blog');

module.exports = async (req, res) => {
  try {
    const blogID = req.params.blogId;
    const { title, detail } = req.body;

    // 1️⃣ Find blog
    const targetBlog = await Blog.findById(blogID);

    if (!targetBlog) {
      return res.status(404).json({
        success: false,
        message: "Blog is not found",
      });
    }

    // 2️⃣ Authorization check
    if (targetBlog.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to edit this blog",
      });
    }

    // 3️⃣ Update text fields
    targetBlog.title = title || targetBlog.title;
    targetBlog.detail = detail || targetBlog.detail;

    // 4️⃣ Handle image update (IMPORTANT PART)
    if (req.files && req.files.length > 0) {
      if (req.files.length > 3) {
        return res.status(400).json({
          success: false,
          message: "Max 3 images allowed",
        });
      }

      // Replace old images with new ones
      const images = req.files.map(
        (file) => `/uploads/blogs/${file.filename}`
      );

      targetBlog.images = images;
    }
    // If no req.files → images remain unchanged

    // 5️⃣ Save blog
    await targetBlog.save();

    // 6️⃣ Return updated blog
    const updatedBlog = await Blog.findById(targetBlog._id)
      .populate("user", "name email")
      .populate("comment.user", "name email");

    successResponse(res, 200, updatedBlog);
  } catch (error) {
    serverError(res, error);
  }
};
