//
// This file is for administration purposes..
// For adding products on the application, among other things...
// Thus, import the express framework first,
const express = require('express');
//
// Create a router application, which is useful for modularization...
const router = express.Router();
//
// Create an empty array for storing the different products. Later we'll be storing in databases...
const products = [];
//
// just like app, router also has some inbuilt method such as use(), get(), post()...
router.get('/add-product', (req, res, next) => {
  //
  //
  //
  // render the add-product page dynamically, thanks to the pug templating engine...
  // thus we have to configure the app.js, to set pug as our template engine, and also point where our pug files are
  res.render('add-product', { pageTitle: 'Add-Product Page' });
});
//
// Write the post router for storing the added product..
// In this case we're storing it in an array, later we'll do well with database..
router.post('/add-product', (req, res, next) => {
  //
  // push the added product to the products array...
  // Now, by the help of the body-parser, we can access the contents of the body...
  products.push({ title: req.body.title });
  //
  // redirect the page back to the home page, thanks to express' redirect method...
  res.redirect('/');
});
//
// export the modules, to make them visible outside this file...
exports.routes = router;
exports.products = products;
