const Organization = require('../models/Organization');
const User = require('../models/User');

// @desc    Get organization details
// @route   GET /api/organizations/:id
// @access  Private
exports.getOrganization = async (req, res, next) => {
  try {
    const org = await Organization.findById(req.params.id).populate('members.userId', 'name email avatar');

    if (!org) {
      return res.status(404).json({ success: false, message: 'Organization not found' });
    }

    // Security check: Only members can see org details
    const isMember = org.members.some(member => member.userId._id.toString() === req.user.id);
    if (!isMember && req.user.role !== 'superadmin') {
      return res.status(403).json({ success: false, message: 'Not authorized to view this organization' });
    }

    res.status(200).json({ success: true, data: org });
  } catch (err) {
    next(err);
  }
};

// @desc    Update organization
// @route   PUT /api/organizations/:id
// @access  Private (Admin only)
exports.updateOrganization = async (req, res, next) => {
  try {
    let org = await Organization.findById(req.params.id);

    if (!org) {
      return res.status(404).json({ success: false, message: 'Organization not found' });
    }

    // Security check: Only org admin or superadmin can update
    const isAdmin = org.members.some(member => member.userId.toString() === req.user.id && member.role === 'admin');
    if (!isAdmin && req.user.role !== 'superadmin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this organization' });
    }

    org = await Organization.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, data: org });
  } catch (err) {
    next(err);
  }
};

// @desc    Add member to organization
// @route   POST /api/organizations/:id/members
// @access  Private (Admin only)
exports.addMember = async (req, res, next) => {
  try {
    const { email, role } = req.body;
    const org = await Organization.findById(req.params.id);

    if (!org) {
      return res.status(404).json({ success: false, message: 'Organization not found' });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found. Please ensure they have an account.' });
    }

    // Check if already a member
    const isAlreadyMember = org.members.some(member => member.userId.toString() === user._id.toString());
    if (isAlreadyMember) {
      return res.status(400).json({ success: false, message: 'User is already a member of this organization' });
    }

    // Add to org members
    org.members.push({ userId: user._id, role: role || 'member' });
    await org.save();

    // Update user's organization and role
    user.organizationId = org._id;
    user.role = role || 'member';
    await user.save();

    res.status(200).json({ 
      success: true, 
      message: 'Member added successfully',
      data: org 
    });
  } catch (err) {
    next(err);
  }
};

