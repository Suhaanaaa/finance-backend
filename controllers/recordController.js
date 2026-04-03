const FinancialRecord = require('../models/FinancialRecord');

// Create a new financial record
const createRecord = async (req, res) => {
  try {
    const { amount, type, category, date, description } = req.body;

    if (!amount || !type || !category) {
      return res.status(400).json({ message: 'Amount, type and category are required' });
    }

    const record = new FinancialRecord({
      userId: req.user.id,
      amount,
      type,
      category,
      date: date || Date.now(),
      description
    });

    await record.save();

    res.status(201).json({
      message: 'Record created successfully',
      record
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while creating record' });
  }
};

// Get all records of the logged-in user with filtering
const getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;

    let query = { userId: req.user.id };

    if (type) query.type = type;
    if (category) query.category = category;
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const records = await FinancialRecord.find(query)
      .sort({ date: -1 });

    res.json(records);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while fetching records' });
  }
};

// Get single record
const getRecordById = async (req, res) => {
  try {
    const record = await FinancialRecord.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    res.json(record);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Update record
const updateRecord = async (req, res) => {
  try {
    const record = await FinancialRecord.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    const updatedRecord = await FinancialRecord.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      message: 'Record updated successfully',
      record: updatedRecord
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while updating record' });
  }
};

// Delete record
const deleteRecord = async (req, res) => {
  try {
    const record = await FinancialRecord.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    await FinancialRecord.findByIdAndDelete(req.params.id);

    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error while deleting record' });
  }
};

module.exports = {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord
};