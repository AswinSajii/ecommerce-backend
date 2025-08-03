// Auth routes placeholder
const express = require('express');
const {
  register,
  login,
  logout,
  getMe,
  checkUser
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/logout', logout);
router.get('/me', protect, getMe);
router.get('/check-user', protect, checkUser);

module.exports = router;
