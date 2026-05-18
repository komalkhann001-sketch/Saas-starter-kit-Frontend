const express = require('express');
const { getOrganization, updateOrganization, addMember } = require('../controllers/orgController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/:id')
  .get(getOrganization)
  .put(updateOrganization);

router.route('/:id/members')
  .post(addMember);

module.exports = router;
