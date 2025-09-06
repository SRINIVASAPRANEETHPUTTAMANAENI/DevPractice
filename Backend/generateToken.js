const jwt = require('jsonwebtoken');

// Your secret key. Keep this secure and never share it.
const secretKey = 'your_super_secret_key_12345';

// The payload containing user information.
// This is the data you want to store in the token.
const payload = {
  user: {
    id: '123456789',
    username: 'testuser',
    role: 'developer'
  }
};

// Options for the token, like expiration time.
const options = {
  expiresIn: '1h' // Token expires in 1 hour
};

// Generate the JWT
const token = jwt.sign(payload, secretKey, options);

console.log('Generated JWT:');
console.log(token);