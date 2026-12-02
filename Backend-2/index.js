//including express module and initializind an app
const express = require('express');
const app = express();

//variable that stores the port number
const port = 3000;

//request -> get / put / post / delete
//path - /, /about, /articles, /blog
app.get('/', (req, res) => {
    res.send("hello!!")  //to get some sort of response on localhost:3000
})

//start your app or server
app.listen(port, () => {
    console.log("application started");
});