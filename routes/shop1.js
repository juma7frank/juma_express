//
// Import the exoress framework for this file...
const express = require('express');
//
// Import the exports from the admin module, for the purposes of displaying products
const adminData = require('./admin');
//
// define the router object for modularization..
const router = express.Router();
//
// define a route for diaplaying the products...
router.get('/', (req, res, next) => {
  //
  // define the products constant, from the admin module...
  const products = adminData.products;
  //
  // point to the pug file for displaying the porducts, with the help of render method found in the response object..
  res.render('shop', { prods: products, docTitle: 'Shop' });
});
//
// export the routes, to be accessible outside this file...
module.exports = router;
