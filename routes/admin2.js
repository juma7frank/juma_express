//
// Import the express framework...
const express = require('express');
//
// Create the router object for modularization
const router = express.Router();
//
// Define an array, into which you'll be storing the new product...
const products = [];
//
// Define a middleware for filling in a form...
router.get('/add-product', (req, res, next) => {
  //
  // Point to the pug file through the help of pug templating engine...
  res.render('add-product', { pageTitle: 'Add Products' });
});
//
// Define a middleware for the post request...
// However the path is the same but the http method differs. This is a possibility
router.post('/add-product', (req, res, next) => {
  //
  // Push the new product onto our products[] array
  products.push({ title: req.body.title });
  //
  // redirect the page to the root path, through thr redirect method...
  res.redirect('/');
});
//
// export the routes and the productes, to make them accessible outside this file
exports.routes = router;
exports.products = products;
