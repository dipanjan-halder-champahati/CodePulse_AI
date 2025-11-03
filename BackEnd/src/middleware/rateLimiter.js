// Unlimited review middleware: all users can review code without restriction
const creditChecker = async (req, res, next) => {
  return next();
};
const rateLimit = require("express-rate-limit");
const User = require("../models/User");

module.exports = {
  creditChecker,
};
