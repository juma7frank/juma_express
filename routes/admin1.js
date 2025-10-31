//
// Import the express module...
const express = require('express');
//
// Now, create a router app, that'll be useful for modularization...
const router = express.Router();
//
// Define an empty array, which will be useful for storing the products added by the user...
const products = [];
//
// Now, define a middleware for collecting the data from the userd
router.get('/add-product', (req, res, next) => {
  //
  // Use the render method to access the pug file from the views folder...
  res.render('add-product', { title: 'AddProduct 😂' }); //?????????????????????????????????
});
//
// Define a middleware for now pushing the collected data to our products array...
router.post('/add-product', (req, res, next) => {
  //
  // Push the added data/product to the products array...
  products.push({ title: req.body.title }); //????????????????????????????????????????
  //
  // redirect the request via the redirect method, provided by expressJS
  res.redirect('/');
});
//
// export the router, so that it can be available by other files outside this one..
exports.routes = router;
exports.products = products;
