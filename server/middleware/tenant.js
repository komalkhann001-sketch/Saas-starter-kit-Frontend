// Middleware to ensure every request is scoped to an organization
exports.tenant = (req, res, next) => {
  if (!req.user.organizationId) {
    return res.status(403).json({
      success: false,
      message: 'User is not associated with any organization',
    });
  }

  // Inject organizationId into the request object for use in controllers
  req.organizationId = req.user.organizationId;
  next();
};
