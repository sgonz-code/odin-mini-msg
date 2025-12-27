const express = require('express');
const app =  express();

const messages = require('./messages')

const path = require('node:path');

const newRoute = require('./routes/newRoute')

app.use(express.urlencoded({ extended: true }));


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


app.get('/', (req, res) =>{
    res.render("index", { title: "Mini Messageboard", messages: messages });
});

app.use('/new', newRoute);

const port = process.env.PORT || 3000;
app.listen(port, () =>{
    console.log(`server is running on the port ${port}`)
})