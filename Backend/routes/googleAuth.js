const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/usermodel');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

router.post('/', async (req, res) => {
    const { token } = req.body;

    try {
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        const { sub: googleId, email, name: username } = payload;

        let user = await User.findOne({ email });

        if (!user) {
            user = new User({
                username,
                email,
                googleId,
            });
            await user.save();
        }

        const jwtPayload = {
            user: {
                id: user.id,
            },
        };

        jwt.sign(
            jwtPayload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' },
            (err, authToken) => {
                if (err) throw err;
                res.json({ token: authToken, user: { username: user.username, email: user.email } });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;