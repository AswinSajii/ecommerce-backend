// User routes placeholder
const express = require('express');
const {
  getUserProfile,
  updateUserProfile
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // Protect all routes after this middleware

router.route('/profile')
  .get(getUserProfile)
  .put(updateUserProfile);

module.exports = router;
