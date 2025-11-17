const Company = require("../models/Company");

// GET all companies
exports.getCompanies = async (req, res) => {
  const companies = await Company.find();
  res.json(companies);
};

// CREATE company
exports.createCompany = async (req, res) => {
  const company = await Company.create(req.body);
  res.json(company);
};

// UPDATE company
exports.updateCompany = async (req, res) => {
  const company = await Company.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(company);
};

// DELETE company
exports.deleteCompany = async (req, res) => {
  await Company.findByIdAndDelete(req.params.id);
  res.json({ message: "Company deleted" });
};
