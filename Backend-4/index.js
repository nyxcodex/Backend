const express = require("express");
const app = express();
const port = 3000;

// //loading middlewarecinto the app
// //inbuilt middleware
app.use(express.json());

// //middleware - logging, auth, validation

// //creation of a middleware
// const loggingMiddleware = function (req, res, next) {
//   console.log("LOGGED");
//   next();
// };
// //loading application into a middleware

// const authMiddleware = function (req, res, next) {
//   console.log("AUTH");
//   res.send("this is the examle where middleware has ended the req response cycle by stopping next()");
// //   next();
// };

// const validationMiddleware = function (req, res, next) {
//   console.log("VALIDATION");
//   next();
// };

// app.use(loggingMiddleware);
// app.use(authMiddleware);
// app.use(validationMiddleware);


const route = require("./routes/route");
//mounting the routes
app.use("/api", route);

// -> /api/student
// -> /api/admin

// respond with "hello world" when a GET request is made to the homepage
app.get("/", (req, res) => {
  console.log("I am route handler");
  console.log(req.body);
  res.send("hello world");
});

app.listen(port, () => {
  console.log(`example app listening on port ${port}`);
});
