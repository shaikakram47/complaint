const Complaint = require("../models/Complaint");

// Show complaint form
exports.showForm = (req, res) => {
  res.render("complaint_form", { title: "Register Complaint" });
};

// Handle form submission
exports.submitForm = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    const complaint = new Complaint({ name, email, message });
    await complaint.save();
    res.render("complaint_success", { title: "Complaint Submitted" });
  } catch (err) {
    next(err);
  }
};

// Show all complaints (admin use)
exports.listComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.render("complaints_list", { title: "All Complaints", complaints });
  } catch (err) {
    next(err);
  }
};