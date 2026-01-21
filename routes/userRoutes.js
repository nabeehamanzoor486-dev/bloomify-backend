const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile, getCart, updateCart } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Private routes
router.get('/profile', protect, getUserProfile);
router.get('/cart', protect, getCart);
router.put('/cart', protect, updateCart);

module.exports = router;
