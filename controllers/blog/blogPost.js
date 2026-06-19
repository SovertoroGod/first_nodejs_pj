const { serverError } = require('../../handler/serverError');
const { successResponse } = require('../../handler/successResponse');
const Blog = require('./../../models/Blog');
const { matchedData } = require("express-validator");

module.exports = async (req, res) => {
  try {

    if (req.files && req.files.length > 3) {
      return res.status(400).json({
        success: false,
        message: "Max 3 images allowed",
      });
    }

    const { title, detail } = matchedData(req, { locations: ["body"] });

    const images = req.files?.map(file => `/uploads/blogs/${file.filename}`) || [];

    const blog = await Blog.create({
      title,
      detail,
      user: req.user.id,
      images,
    });

    await blog.populate("user", "name email");

    successResponse(res, 201, blog);

  } catch (error) {
    console.error(error);
    serverError(res, error);
  } 
};

