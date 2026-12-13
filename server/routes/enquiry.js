const express = require('express');
const { body } = require('express-validator');
const rateLimit = require('express-rate-limit');
const { createEnquiry, listEnquiries } = require('../controllers/enquiryController');

const router = express.Router();

// Max 5 enquiries per IP per 15 minutes
const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many enquiries from this device. Please try again later.' },
});

const validators = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').trim().isEmail().withMessage('Enter a valid email').normalizeEmail(),
  body('phone')
    .trim()
    .matches(/^[0-9+\-\s()]{7,20}$/)
    .withMessage('Enter a valid phone number'),
  body('city').optional().trim().isLength({ max: 100 }),
  body('service').optional().trim(),
  body('message').optional().trim().isLength({ max: 2000 }).withMessage('Message is too long'),
];

router.post('/', enquiryLimiter, validators, createEnquiry);
router.get('/', listEnquiries);

module.exports = router;
