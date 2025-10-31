//
// Import the path module, so that it can work on all operating systems
const path = require('path');
//
// Import the necessary express module..
const express = require('express');
//
// Create an application that's based on that express framework...
const app = express();
//
// Configure your template emgines, i.e pug, via app.set() method...
app.set('view engine', 'pug');
//
// Tell express where to find the pug files
app.set('views', 'views');
//
// import the necessary routes, in this case starting with the admin route...
const adminData = require('./routes/admin');
//
// import also the shop route...
const shopRoutes = require('./routes/shop');
//
// for parsing incoming requests, use a third party library called bordy-parser for the same...
const bodyParser = require('body-parser');
//
// serve the css file staticatlly, thanks to expressJS
app.use(express.static(path.join(__dirname, 'public')));
//
// Now, we use bosy parser as a middleware, since it has te inbuilt parsing logic in it...
app.use(bodyParser.urlencoded({ extended: false }));
//
// Now pass the admin routes as a middleware...
// The first argument, i.e '/admin', is to filter the path, such that it should begin with this one, before the other one defined in the admin module
app.use('/admin', adminData.routes);
//
// Pass the shop routes as a middleware...
app.use(shopRoutes);
//
// In case of a page not being found, run the following middlware...
app.use((req, res, next) => {
  //
  // Point to the pug file, for the purposes of dynamically generating the html code...
  res.render('404', { title: '🛑 404 ~ Page not Found!' });
});
//
// Create the server on the specified port, and listen for the same...
// This is made possible in express, by simply passing the port number in the inbuilt listen() method...
app.listen(3000);
