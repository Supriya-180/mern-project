require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const authMiddleware = require('./middleware/authjwt');
const postsRoute = require('./routes/posts');
const rateLimit = require('express-rate-limit');
const commentRoutes = require('./routes/comments');
require('./models/User');

console.log('Mongo URI..............:', process.env.MONGO_URI);

const app = express();
const PORT = process.env.PORT || 3000;

// Set up rate limiter: maximum of 1 request per 15 minutes per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1, // Limit each IP to 1 request per `window` (here, per 15 minutes)
  message: "Too many password-reset attempts. Please try again later.",
});

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(bodyParser.json());
app.use('/auth/forgot', limiter);
app.use('/auth', authRoutes);
app.use('/posts', postsRoute);
app.use('/uploads', express.static('uploads'));
app.use('/comments', commentRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to db...'))
  .catch((error) => console.log(error));

app.get('/profile', authMiddleware, (req, res) => {
  res.json({ message: 'You are authenticated', user: req.user });
});

app.get('/', (req, res) => {
  res.send('Hello, MERN!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
