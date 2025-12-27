const express = require('express');
const router = express.Router();
const messages = require('../messages')

router.get('/', (req, res) =>{
    res.render("form", { title: "From" });
});


router.post('/', (req, res) => {
    const { user, message } = req.body;
    messages.push({ text: message, user: user, added: new Date() });

    res.redirect('/');

});

module.exports = router;