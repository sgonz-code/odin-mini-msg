const express = require('express');
const router = express.Router();
const messages = require('../messages');


router.get('/:user', (req, res) => {
  const user = req.params.user;

  const message = messages.find(m => m.user == user);
  if (!message) return res.status(404).send('Message not found');

  res.render('fullInfo', { message });
});

module.exports = router;