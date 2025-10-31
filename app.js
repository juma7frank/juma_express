//
// Import the path module, for it to work in all operating systems
const path = require('path');
//
// Import the express framework
const express = require('express');
//
// Create an express application
const app = express();
//
// Configure the template engine, and point to where the pug files are..
app.set('view engine', 'pug');
//
// tell express the folder to find the pug files. The default folder is usually views though
app.set('views', 'views');
//
// Import the third party library, i.e body-parser, for reading the body of the incoming requests...
const bodyParser = require('body-parser');
//
// Import the different routes necessary for creating the middlewares...
const adminData = require('./routes/admin');
const shopRoutes = require('./routes/shop');
//
// Run the bordy-parser like any other middleware, since it's one in the end...
app.use(bodyParser.urlencoded({ extended: false }));
//
// Thankfully, with express, ywe can access files statically..
// Therefore, access the css files statically...
app.use(express.static(path.join(__dirname, 'public')));
//
// Define the middlewares for funnelling through requests..
// Start with the admin one first, since it's path is more specific...
app.use('/admin', adminData.routes); // this will run for: '/admin/whatever is in the admin route', it's called filtering
app.use(shopRoutes);
//
// Define a middleware for any page that's not found..
app.use((req, res, next) => {
  //
  // render the 'page-not-found' page, thanks to the templating engine...
  res.status(404).render('404', { docTitle: '404 - Page Not Found' });
});
//
// Create the sever, and listen for the same, thanks to the express' listen() method,
// otherwise with the vanilla nodeJS, we'll had to do things manually...
app.listen(3000);
