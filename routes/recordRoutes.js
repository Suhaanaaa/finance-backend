const express = require('express');
const router = express.Router();
const { 
  createRecord, 
  getRecords, 
  getRecordById, 
  updateRecord, 
  deleteRecord 
} = require('../controllers/recordController');

const { protect, authorize } = require('../controllers/authMiddleware');

// All routes are protected (user must be logged in)
router.use(protect);

// Viewer → can only view records
// Analyst → can view records + summaries
// Admin → full access

router.post('/', authorize('analyst', 'admin'), createRecord);
router.get('/', authorize('viewer', 'analyst', 'admin'), getRecords);
router.get('/:id', authorize('viewer', 'analyst', 'admin'), getRecordById);
router.put('/:id', authorize('analyst', 'admin'), updateRecord);
router.delete('/:id', authorize('admin'), deleteRecord);

module.exports = router;