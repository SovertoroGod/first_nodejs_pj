exports.successResponse = (res, code, result, pagination = null) => {
    if (pagination == null) {
        return res.status(code).json({
            success: true,
            message: "Response Success",
            data: result
        })
    } else {
        return res.status(code).json({
            success: true,
            message: "Response Success",
            data: result,
            pagination: {
                items: pagination.totalBlogs,
                totalPages: pagination.totalPages,
                currentPage: pagination.currentPage,
            },
        });
    }
    
};