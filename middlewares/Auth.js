const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();


const auth = async (req, res, next) => {
    console.log("Auth middleware invoked", req.cookies);
  try {
    const token = req.cookies.token || req.body.token; 
    console.log("Token received in auth middleware:", token);
    if (!token) {
      return res.status(401).json({
        success:false,
        message: "No token provided, authorization denied",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // Attach the decoded user information to the request object
     next(); // Proceed to the next middleware or route handler
  }

catch (error) {
    console.error("Error in auth middleware:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
} 

const isStudent = (req, res, next) => {
  
  if (req.user && req.user.role === "student") {
    next(); // User is a student, proceed to the next middleware or route handler
  } else {
    return res.status(403).json({
      success: false,
      message: "Access denied. Only students are allowed.",
    });
  }
}

const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next(); // User is an admin, proceed to the next middleware or route handler
  } else {
    return res.status(403).json({
      success: false,
      message: "Access denied. Only admins are allowed.",
    });
  }
}

module.exports = { auth, isStudent, isAdmin };