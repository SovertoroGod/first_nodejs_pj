const { validationResult } = require("express-validator");

module.exports = (req, res, next) => {
    const validateError = validationResult(req);
    if (!validateError.isEmpty()) {
        return res.status(400).json({
            error: validateError.array()
        })
    };
    // req.validated = 
    next();
}

// module.exports = {
//     validateFunction
// }