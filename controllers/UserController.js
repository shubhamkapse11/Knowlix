const express = require("express");
const User = require("../models/UserModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
const cookieParser = require("cookie-parser");

const userSignup = async (req, res) => {
  const { name, email, password, role } = req.body;

  // Validate required fields
  if (!name || !email || !password || !role) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  // user Already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "User with this email already exists",
    });
  }

  // hash the password before saving to the database
  const hashedPassword = await bcrypt.hash(password, 10);

  // create new user
  const newUser = new User({
    name,
    email,
    password: hashedPassword,
    role,
  });

  // save the new user to the database
  await newUser.save();

  // return success response
  return res.status(201).json({
    success: true,
    message: "User created successfully",
  });
};

const userLogin = async (req, res) => {
  const { email, password } = req.body;

  console.log("Login request received:", { email, password });


  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  try {
    const userExisting = await User.findOne({ email });

    if (!userExisting) {
      return res.status(400).json({
        success: false,
        message: "User with this email does not exist",
      });
    }

    // compare the password with the hashed password in the database
    const isPasswordValid = await bcrypt.compare(
      password,
      userExisting.password,
    );
    if (!isPasswordValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid password",
      });
    }
    //Cookies and token generation can be added here for session management(cookie -parser)

    const payload = {
      userId: userExisting._id,
      role: userExisting.role,
      email: userExisting.email,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });


    userExisting.token = token; // Add the token to the user object
   userExisting.password = undefined; // Remove password from the user object before sending it in the response
 
    if (!token) {
      return res.status(500).json({
        success: false,
        message: "Token generation failed",
      });
    }

   

    res
      .cookie("token", token, {
        httpOnly: true,
        // secure: true,
        // sameSite: "Strict",
      })
      .status(200)
      .json({
        success: true,
        message: "Login successful",
        token: token,
        user: userExisting, // Send the user object in the response
      });
  } catch (error) {
    console.error("Error during login:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = { userSignup, userLogin };
