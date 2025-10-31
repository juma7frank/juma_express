//
// Import the path module, to make it work on all the operating systems
const path = require('path');
// import the express framework/object, however you want to call it...
const express = require('express');
//
// create an app based on express..
const app = express();
//
// configure the template engine I'll be using
app.set('view engine', 'pug');
//
// tell express where to check the template engine files, i.e from the views folder
app.set('views', 'views');
//
// Import the necessary routed from other files, that are specifically stored in the routes folder
// We start with the admin route...
const adminData = require('./routes/admin');
//
// Importing the shop route...
const shopRoutes = require('./routes/shop');
//
//
// Use the third party 'body-parser' for parsing incoming request...
const bodyParser = require('body-parser');
//
// use the body-parser as a middleware
app.use(bodyParser.urlencoded({ extended: false }));
//
// server the css (and other files if needed) statically, which means to give read access...
app.use(express.static(path.join(__dirname, 'public')));
//
// Define the admin middleware...
// Then notice that we're filtering the path to start with '/admin'...
app.use('/admin', adminData.routes);
//
// Define the shop middleware..
app.use(shopRoutes);
//
// Incase a page isn't found, run the following route...
app.use((req, res, next) => {
  //
  // Use the pug templating engine for dynamically generating the html code
  res.status(404).render('404', { docTitle: '404 ~ Page Not Found!' });
});
//
// Create the server and listen for the incoming request
app.listen(3000);
