const express = require('express');
const router = express.Router();

// Import the userController function from UserController.js
const { userController } = require('../controllers/UserController');


// Define the route for user registration
router.post('/register', userController);



module.exports = router;