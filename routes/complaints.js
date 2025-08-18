var express = require('express');
var router = express.Router();

// Show complaint form
router.get('/new', function(req, res) {
  res.render('complaint_form', { title: 'Register Complaint' });
});

// Handle complaint form submission
router.post('/new', function(req, res) {
  const { name, email, complaint } = req.body;
  
  // Later, you’ll connect this to MongoDB to save complaints
  console.log("New Complaint:", { name, email, complaint });

  res.render('complaint_success', { 
    title: 'Complaint Submitted', 
    name: name 
  });
});

module.exports = router;
