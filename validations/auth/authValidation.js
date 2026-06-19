// const express = require("express");
const { check, body } = require("express-validator");


const registerValidation = [
    body("name")
        .notEmpty()
        .withMessage("name must be required"),
    body("email")
        .isEmail()
        .withMessage("Email format is not correct"),
    body("password")
        .isLength({min:8})
        .withMessage("Password must be 8 character"),
    body("role")
        .optional()
        .isIn(["user", "admin"])
        .withMessage("Role must be user or admin")
];

const loginValidation = [
    body("email")
        .notEmpty()
        .isEmail()
        .withMessage("Invalid Email"),
    body("password")
        .notEmpty()
        .withMessage("Invalid Password")
];

module.exports = {
    registerValidation,
    loginValidation
}