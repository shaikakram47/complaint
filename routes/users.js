var express = require('express');
var router = express.Router();

// Example Users Page
router.get('/', function(req, res, next) {
  res.render('users', { title: 'User Dashboard' });
});

module.exports = router;
