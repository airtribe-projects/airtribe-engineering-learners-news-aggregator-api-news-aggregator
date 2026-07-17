const { validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

/**
 * Runs after an array of express-validator checks.
 * If any validation failed, responds with 400 and the list of issues.
 * Usage: router.post('/route', [check1, check2], validate, controllerFn)
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const details = errors.array().map((e) => ({ field: e.path, message: e.msg }));
    throw new ApiError(400, 'Validation failed', details);
  }
  next();
};

module.exports = validate;
