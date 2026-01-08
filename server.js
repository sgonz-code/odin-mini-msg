const express = require('express');
const app =  express();

const messages = require('./messages')

const path = require('node:path');

const newRoute = require('./routes/newRoute')

const full = require('./routes/full');

app.use(express.urlencoded({ extended: true }));


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");


app.get('/', (req, res) =>{
    res.render("index", { title: "Mini Messageboard", messages: messages });
});

app.use('/new', newRoute);
app.use('/full', full);

const port = process.env.PORT || 3000;
app.listen(port, () =>{
    console.log(`server is running on the port ${port}`)
})