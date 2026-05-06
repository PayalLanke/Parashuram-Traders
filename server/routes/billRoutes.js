const express = require('express');
const router = express.Router();
const { getBills, createBill, getBillById } = require('../controllers/billController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getBills).post(protect, createBill);
router.route('/:id').get(protect, getBillById);

module.exports = router;
