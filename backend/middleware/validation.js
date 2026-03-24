const { body, validationResult } = require('express-validator');

const featureValidationRules = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 255 }).withMessage('Title must be under 255 characters'),

  body('description')
    .trim()
    .notEmpty().withMessage('Description is required'),

  body('priority')
    .isIn(['Low', 'Medium', 'High']).withMessage('Priority must be Low, Medium, or High'),

  body('status')
    .isIn(['Open', 'In Progress', 'Completed']).withMessage('Status must be Open, In Progress, or Completed'),
];

const statusValidationRules = [
  body('status')
    .isIn(['Open', 'In Progress', 'Completed']).withMessage('Status must be Open, In Progress, or Completed'),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(e => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

module.exports = { featureValidationRules, statusValidationRules, validate };
