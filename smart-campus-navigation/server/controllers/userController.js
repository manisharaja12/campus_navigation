const User = require('../models/User');

exports.listUsers = async (req, res, next) => {
  try {
    const items = await User.find().sort({ name: 1 }).lean();
    res.json(items);
  } catch (e) {
    next(e);
  }
};

exports.createUser = async (req, res, next) => {
  try {
    const doc = await User.create(req.body);
    res.status(201).json(doc);
  } catch (e) {
    next(e);
  }
};
