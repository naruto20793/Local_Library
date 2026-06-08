var LordItem = require('../models/lordItem');
var catalog = require('../data/lordCatalog');
// List items by category (renders HTML or returns JSON)
exports.listByCategory = async function(req, res, next) {
  try {
    const category = req.params.category;
    const items = await LordItem.find({ category: category }).sort({ createdAt: -1 });
    if (req.accepts('html')) {
      const route = req.params.route || (category + 's');
      return res.render('lord/index', { title: `Lord of Mysteries - ${category}`, items, category: category, route, catalog });
    }
    res.json(items);
  } catch (err) {
    next(err);
  }
};

// Show create form
exports.createForm = function(req, res, next) {
  const category = req.params.category;
  const route = req.params.route || (category + 's');
  res.render('lord/form', { title: `Create ${category}`, item: {}, category, route, action: 'create', catalog });
};

// Create item in category
exports.createItem = async function(req, res, next) {
  try {
    const category = req.params.category;
    const payload = {
      category: category,
      name: req.body.name,
      role: req.body.role,
      group: req.body.group,
      power: req.body.power,
      description: req.body.description
    };
    const item = new LordItem(payload);
    await item.save();
    if (req.accepts('html')) return res.redirect(`/lord/${req.params.route || (req.params.category + 's')}`);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

// Get single item (render or JSON)
exports.getItem = async function(req, res, next) {
  try {
    const item = await LordItem.findById(req.params.id);
    if (!item) return res.status(404).send('Not found');
    if (req.accepts('html')) {
      const route = req.params.route || (item.category + 's');
      return res.render('lord/detail', { title: item.name, item, route, catalog });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

// Show edit form
exports.editForm = async function(req, res, next) {
  try {
    const item = await LordItem.findById(req.params.id);
    if (!item) return res.status(404).send('Not found');
    const route = req.params.route || (item.category + 's');
    res.render('lord/form', { title: `Edit ${item.name}`, item, category: item.category, route, action: 'edit', catalog });
  } catch (err) {
    next(err);
  }
};

// Update item
exports.updateItem = async function(req, res, next) {
  try {
    const updates = {
      name: req.body.name,
      role: req.body.role,
      group: req.body.group,
      power: req.body.power,
      description: req.body.description
    };
    const item = await LordItem.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!item) return res.status(404).send('Not found');
    if (req.accepts('html')) return res.redirect(`/lord/${req.params.route || (item.category + 's')}`);
    res.json(item);
  } catch (err) {
    next(err);
  }
};

// Delete item
exports.deleteItem = async function(req, res, next) {
  try {
    const item = await LordItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).send('Not found');
    if (req.accepts('html')) return res.redirect(`/lord/${req.params.route || (req.params.category || item.category) + 's'}`);
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
};
