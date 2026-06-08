var express = require('express');
var router = express.Router();
var lordController = require('../controllers/lordController');

// Sub-routes: /characters, /artifacts, /locations
const allowed = ['characters','artifacts','locations'];

function mapCategory(routeName) {
  if (routeName === 'characters') return 'character';
  if (routeName === 'artifacts') return 'artifact';
  if (routeName === 'locations') return 'location';
  return null;
}

allowed.forEach((sub) => {
  const cat = mapCategory(sub);
  // list and create
  router.route('/' + sub)
    .get(function(req, res, next) { req.params.category = cat; req.params.route = sub; next(); }, lordController.listByCategory)
    .post(function(req, res, next) { req.params.category = cat; req.params.route = sub; next(); }, lordController.createItem);

  // form to create new item
  router.get('/' + sub + '/new', function(req, res, next) { req.params.category = cat; req.params.route = sub; next(); }, lordController.createForm);

  // form to edit item
  router.get('/' + sub + '/:id/edit', function(req, res, next) { req.params.category = cat; req.params.route = sub; next(); }, lordController.editForm);

  // single item operations
  // single item operations (support HTML-friendly POST endpoints as well)
  router.get('/' + sub + '/:id', function(req, res, next){ req.params.category = cat; req.params.route = sub; next(); }, lordController.getItem);
  router.post('/' + sub + '/:id/update', function(req, res, next){ req.params.category = cat; req.params.route = sub; next(); }, lordController.updateItem);
  router.post('/' + sub + '/:id/delete', function(req, res, next){ req.params.category = cat; req.params.route = sub; next(); }, lordController.deleteItem);
  router.put('/' + sub + '/:id', lordController.updateItem);
  router.delete('/' + sub + '/:id', lordController.deleteItem);
});

module.exports = router;
