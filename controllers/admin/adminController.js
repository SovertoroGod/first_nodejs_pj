const express = require('express');
const User = require('./../../models/User');
const { serverError } = require('../../handler/serverError');
const { successResponse } = require('../../handler/successResponse');

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        // res.status(201).json({ success: true,  users });
        successResponse(res, 201, users);
    } catch (error) {
        // res.status(500).json({ message: "Server Error :", error });
        serverError(res, error);
    }
}