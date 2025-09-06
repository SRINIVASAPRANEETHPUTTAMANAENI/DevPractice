const express = require('express');
const router = express.Router();
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const auth = require('../middleware/authmiddleware');

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// @route   POST /api/upload/single
// @desc    Upload a single file to Cloudinary
// @access  Private
router.post('/single', auth, upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ msg: 'No file uploaded' });
        }

        const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/svg+xml', 'application/pdf'];
        
        if (!allowedMimeTypes.includes(req.file.mimetype)) {
            return res.status(400).json({ msg: `Invalid file type: ${req.file.originalname}` });
        }

        const base64String = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload(base64String, {
                folder: 'devpractice',
            }, (error, result) => {
                if (error) {
                    return reject(error);
                }
                resolve(result);
            });
        });

        const uploadedFile = {
            url: result.secure_url,
            filename: req.file.originalname,
            type: req.file.mimetype,
        };

        res.json(uploadedFile);
    } catch (err) {
        console.error('File upload failed:', err.message);
        res.status(500).json({ msg: 'Server Error', details: err.message });
    }
});

module.exports = router;