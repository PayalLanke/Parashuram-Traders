const express = require('express');
const router = express.Router();
const { createInquiry, getInquiries, getMyInquiries } = require('../controllers/inquiryController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').post(createInquiry).get(protect, admin, getInquiries);
router.route('/my').get(protect, getMyInquiries);

module.exports = router;
