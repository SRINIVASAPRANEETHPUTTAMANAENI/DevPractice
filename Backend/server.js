const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const cloudinary = require('cloudinary').v2;
const authRoutes = require('./routes/auth');
const users = require('./routes/users');
const projectRoutes = require('./routes/projects');
const uploadRoutes = require('./routes/upload'); 
const googleAuthRoutes = require('./routes/googleAuth');
const userRoutes = require('./routes/users'); // Import the new user route

dotenv.config();

try {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  console.log('Cloudinary configured successfully');
} catch (e) {
  console.error('Cloudinary configuration failed:', e.message);
  process.exit(1);
}

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/upload', uploadRoutes); 
app.use('/api/auth/google', googleAuthRoutes);
app.use('/api/users', userRoutes); // Use the new user route
app.use('/api/users', users);


app.get('/', (req, res) => {
  res.send('API is running...');
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});