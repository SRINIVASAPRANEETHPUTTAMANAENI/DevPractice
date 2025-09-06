const dotenv = require('dotenv');
const cloudinary = require('cloudinary').v2;

dotenv.config();

console.log("Attempting to configure Cloudinary...");
console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
console.log("API Key:", process.env.CLOUDINARY_API_KEY);

try {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
  });
  console.log("Cloudinary configuration successful!");
} catch (error) {
  console.error("Cloudinary configuration failed:", error.message);
}