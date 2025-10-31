//
// Import the path module, for it to work on all the operating systems
const path = require('path');
//
// This is an application to check if I, Juma, has understood what I've been learning about express.js
// Anyway, lemme beging by importing express, the NodeJS framework I'm using
const express = require('express');
//
// Now, create an express application since you already have express in your file
const app = express();
//
// Since I'll be using templating engine for dynamically rendering my html page, I'll use the pug templating engine...
// Thus I have to configue the engine globally, and I do that with the method set, which express offers us...
app.set('view engine', 'pug');
//
// Next we need to tell express where to find our templates..
// Now, by default, the default folders that'll be looked if I don't specify is the views folder, but for constistency purposes, let's explicitly...
app.set('views', 'views');
//
// Next, I'll import the admin routes...
const adminData = require('./routes/admin');
//
// Also, I'll import the shop routes
const shopRoutes = require('./routes/shop');
//
// Import the body-parser, for parsing/reading incoming request..
const bodyParser = require('body-parser');
//
// Now, use the urlencoded() method that's inbuilt in the bodyParser library, that helps us in parsing the incoming requests...
app.use(bodyParser.urlencoded({ extended: false }));
//
// I now wanna server files statically, i.e read access to files, which will help me in serving files like external css files
// Static means that's directly forwarded to the filesystem..
// Here's how we go about it:...
app.use(express.static(path.join(__dirname, 'public')));
//
//
app.use('/admin', adminData.routes);
//
//
app.use(shopRoutes);
//
// In case a page isn't found, I can set the 404 page not found error!
app.use((req, res, next) => {
  //
  // Now, it's a good convention to set the status code, in this case is the 404 status code...
  res.status(404).send('<h1>Oops! Page Not Found! 🛑</h1>');
});
//
// Create the server & listen for the specified port, thanks to expressJS...
app.listen(3000);
