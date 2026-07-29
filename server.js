const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.use(express.static(path.join(__dirname, "public")));

app.post("/send-email", async (req, res) => {
  const { to, subject, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: 'girija282911@gmail.com',
        pass: 'ffbm ydya fzxc wtza'
      }
    });

    const mailOptions = {
      from: 'girija282911@gmail.com',
      to,
      subject,
      text: message
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('Email sent:', result.response);
    res.send('Email sent successfully');

  } catch (error) {
    console.error(error);
    res.status(500).send('Failed to send email');
  }
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});