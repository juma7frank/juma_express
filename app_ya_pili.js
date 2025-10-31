//
// Import the path module, to make it work on all operating systems
const path = require('path');
//
// Import the express framework for this application, or rather for this file 😁
const express = require('express');
//
// Create an express application
const app = express();
//
// templating engine...
app.set('view engine', 'pug');
//
// HTML templates to look upon
app.set('views', 'views');
//
// Import the admin route...
const adminData = require('./routes/admin');
//
// Import the shop route...
const shopRoutes = require('./routes/shop');
//
// Import for a third party library, for helping in parsing/reading of
const bodyParser = require('body-parser');
//
// Use body-parser as a normal middleware function
app.use(bodyParser.urlencoded({ extended: false }));
//
// Server files statically...
app.use(express.static(path.join(__dirname, 'public')));
//
//
app.use('/admin', adminData.routes);
//
//
app.use(shopRoutes);
//
// Incase the url entered doesn't exist, run the following 404 error middleware...
app.use((req, res, next) => {
  res.send('<h1>Oops! Page Not Found<h2>');
});
//
// Create the server, and listen for the same, thanks to expressJS, that has made the work easy
app.listen(3000);
