const express = require("express");
const router = express.Router();

const auth = function(req,res,next) {
  console.log("I am inside Auth middleware");

  //for better undertanding ading a dummy user
  req.user = {userId:1, role:"admin"};

  if(req.user) {
    //if valid user present in req, proceed to next middleware
     next();
  }
  else {
    //if not a valid user
    res.json ({
      success: false,
      message: "Not a Valid User",
    })
  }
}


const isStudent = function (req,res,next) {
  console.log("I am inside student middleware");

  if(req.user.role === "student") {
    next();
  }
  else{
    res.json({
      success: false,
      meesage: "Access denied, this route is only for admin"
    })
  }
}

const isAdmin = function (req,res,next) {
  console.log("I am inside admin middleware");

  if (req.user.role === "admin") {
    next();
  }
  else {
    res.json({
      success:false,
      message:"Access denied, this route is only for admin"
    })
  }
}

//routes

router.get("/student",auth,isStudent,(req,res) => {
  console.log("I am inside student route");
  res.send("Students specific page");
})

router.get("/admin", auth, isAdmin, (req, res) => {
  console.log("I am inside student route");
  res.send("Admin specific page");
});

module.exports = router;
