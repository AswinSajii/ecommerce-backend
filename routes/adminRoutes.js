// Admin routes placeholder
const express = require('express');
const {
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
  checkAdmin
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // Protect all routes
router.use(authorize('admin')); // Admin only

router.get('/check-admin', checkAdmin);
router.route('/users')
  .get(getAllUsers);

router.route('/users/:id')
  .get(getUser)
  .put(updateUser)
  .delete(deleteUser);

module.exports = router;
