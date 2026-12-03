const express = require('express');
const User = require('../models/UserModel');    
const bcrypt = require('bcrypt');

const userController =  async (req, res) => {

    const { name, email, password, role } = req.body;

    // Validate required fields
    if (!name || !email || !password || !role) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required' });
    }

    // user Already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: 'User with this email already exists' });
    }

    // hash the password before saving to the database
    const hashedPassword = await bcrypt.hash(password, 10);

    // create new user
    const newUser = new User({
        name,
        email,
        password: hashedPassword,
        role
    });

    // save the new user to the database
    await newUser.save();

    // return success response
    return res.status(201).json({
        success: true,
        message: 'User created successfully'
    });

}


module.exports = { userController };