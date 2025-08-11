const express = require('express');
const path = require('path');
const engine = require('ejs-mate');
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');
require('dotenv').config();
const deiniRoutes = require('./routes/deiniRoutes');
const axios = require('axios');
const app = express();
const port = process.env.PORT || 3000;

app.engine('ejs', engine);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => res.render('home', { title: 'Home' }));
app.get('/about', (req, res) => res.render('about', { title: 'About Us' }));
app.get('/services', (req, res) => res.render('services', { title: 'Services' }));
app.get('/contact', (req, res) => res.render('contact', { title: 'Home' }));

app.post('/contact',
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('message').notEmpty().withMessage('Message cannot be empty'),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('contact', { errors: errors.array() });
    }

    const { name, email, message } = req.body;
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD
      }
    });

    const mailOptions = {
      from: email,
      to: process.env.EMAIL,
      subject: `Message from ${name}`,
      text: message
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        return res.render('contact', { errors: [{ msg: 'Failed to send message' }] });
      }
      res.render('contact', { errors: [{ msg: 'Message sent successfully' }] });
    });
  }
);
app.use('/deini/schako/kiri/login', deiniRoutes);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
