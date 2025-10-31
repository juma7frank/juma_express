//
// Import the path module, for it to work on all operating systems
const path = require('path');
//
// Import the express framework...
const express = require('express');
//
// Create an express application
const app = express();
//
// Configure the templating engine...
app.set('view engine', 'pug');
//
// Point the folder for checking the templating engine..
// NB: By default the folder is views, so you may not need to explicitly state that i's from the views folder!
app.set('views', 'views');
//
// Import the necessary routes for the creation of middlewares...
const adminData = require('./routes/admin');
const shopRoutes = require('./routes/shop');
//
// Import the third party library for parsing the incoming request, a package called 'body-parser'
const bodyParser = require('body-parser');
//
// However, the body-parser has to be passed as a middleware
app.use(bodyParser.urlencoded({ extended: false }));
//
// Thanks to epxress, you can statically (having read access to files) access the css filee...
app.use(express.static(path.join(__dirname, 'public')));
//
// Run through the middlewares, starting with the admin route..
app.use('/admin', adminData.routes);
//
// Pass the shop route/middleware now...
app.use(shopRoutes);
//
// Create the server, and listen for the requests...
app.listen(3000);
