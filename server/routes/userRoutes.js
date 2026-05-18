const express = require('express');
const { updateProfile, getUsers } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const { tenant } = require('../middleware/tenant');

const router = express.Router();

router.use(protect);
router.use(tenant);

router.put('/profile', updateProfile);
router.get('/', authorize('admin', 'superadmin'), getUsers);

module.exports = router;
