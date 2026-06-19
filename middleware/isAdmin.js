const express = require("express");

module.exports = (req, res, next) => {
    console.log("user",req.user)
    if (req.user.role !== "admin") {
        res.status(403).json({message:"Access Denied"})
    }
    next();
}