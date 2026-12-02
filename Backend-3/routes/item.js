//store item specific routes in this file

const express = require("express");
const router = express.Router();

//express router
// define the home page route
router.get("/", (req, res) => {
  res.send("Got a GET Request")
//   res.sendFile("../dummy.html", { root: __dirname });
});

//post reqest
router.post("/items", (req, res) => {
  // res.send("Got a POST Request");
  res.json({ x: 1, y: 2, z: 3 });
});

//put request
router.put("/items/:id", (req, res) => {
  res.send("Got a PUT Request");
});

//delete request
router.delete("/items/:id", (req, res) => {
  res.send("Got a DELETE Request");
});

module.exports = router;
