const { check } = require("express-validator");

exports.blogValidator = [
    check("title")
        .notEmpty()
        .withMessage('Fill title'),
    check("detail")
        .notEmpty()
        .withMessage("Fill blog detail")
];

