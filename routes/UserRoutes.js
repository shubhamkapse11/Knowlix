const express = require('express');
const router = express.Router();

// Import the userSignup function from UserController.js
const { userSignup , userLogin } = require('../controllers/UserController');
const { auth  } = require('../middlewares/Auth');

// Define the route for user registration
router.post('/register', userSignup);
router.post("/login", userLogin);

// protected route 

router.get("/student" ,auth,(req,res) => {
    res.status(200).json({
        success: true,
        message: "Welcome Student"
    })
})


// router.get("/admin" , auth , isAdmin , (req,res) => {
//     res.status(200).json({
//         success: true,
//         message: "Welcome Admin"
//     })
// })




module.exports = router;