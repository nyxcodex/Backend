const express = require("express");
const app = express();
// const port = process.env.PORT 
// const dotenv = require('dotenv')
const connectDB = require('./config/db')
const productRoutes = require('./routes/productRoutes')

const PORT = 3000;

//load env
// dotenv.config();

//connect to database
connectDB();

// respond with "hello world" when a GET request is made to the homepage
app.get("/", (req, res) => {
  res.send("hello world");
});

app.use('/api', productRoutes);

app.listen(PORT, () => {
    console.log(`Product app listening on port ${PORT}`)
})