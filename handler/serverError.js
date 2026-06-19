exports.serverError = (res, err) => {
    return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: err.message,
    });
};