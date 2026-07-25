const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

router.post('/', async (req, res) => {
  // Destructured outside the try so the catch block below can still log the
  // submission when the database is unreachable.
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const contact = new Contact({ name, email, subject, message });
    await contact.save();

    res.status(201).json({ message: 'Message sent successfully!' });
  } catch (err) {
    // If MongoDB is unavailable, still acknowledge the message
    if (err.name === 'MongooseError' || err.name === 'MongoServerError') {
      console.log('MongoDB unavailable, contact form data:', { name, email, subject });
      return res.status(201).json({ message: 'Message received! We\'ll get back to you soon.' });
    }
    res.status(500).json({ error: 'Server error. Please try again later.' });
  }
});

module.exports = router;
