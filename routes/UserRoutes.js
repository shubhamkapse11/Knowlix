const express = require('express');
const router = express.Router();

// Import the userSignup function from UserController.js
const { userSignup , userLogin } = require('../controllers/UserController');
const { auth, isStudent, isAdmin  } = require('../middlewares/Auth');

// Define the route for user registration
router.post('/register', userSignup);
router.post("/login", userLogin);

// protected route 

router.get("/student" ,auth,isStudent,(req,res) => {
    res.status(200).json({
        success: true,
        message: "Welcome Student"
    })
})

router.get("/admin" , auth , isAdmin , (req,res) => {
    if (req.user && req.user.role === "admin") {
    res.status(200).json({
        success: true,
        message: "Welcome Admin"
    })
    } else {
        res.status(403).json({
            success: false,
            message: "Access denied. Only admins are allowed."
        })
    }}
)






module.exports = router;