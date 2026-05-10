const Location = require('../models/Location');

exports.listLocations = async (req, res, next) => {
  try {
    const { q, category } = req.query;
    const filter = {};
    if (category) filter.category = String(category).toLowerCase();
    if (q) filter.name = new RegExp(q, 'i');
    const items = await Location.find(filter).sort({ name: 1 }).lean();
    res.json(items);
  } catch (e) {
    next(e);
  }
};

exports.getLocation = async (req, res, next) => {
  try {
    const doc = await Location.findById(req.params.id).lean();
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json(doc);
  } catch (e) {
    next(e);
  }
};

exports.createLocation = async (req, res, next) => {
  try {
    const doc = await Location.create(req.body);
    res.status(201).json(doc);
  } catch (e) {
    next(e);
  }
};

exports.updateLocation = async (req, res, next) => {
  try {
    const doc = await Location.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json(doc);
  } catch (e) {
    next(e);
  }
};

exports.deleteLocation = async (req, res, next) => {
  try {
    const doc = await Location.findByIdAndDelete(req.params.id).lean();
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.status(204).send();
  } catch (e) {
    next(e);
  }
};
