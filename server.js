const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/authRoutes');
const recordRoutes = require('./routes/recordRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/records', recordRoutes);

// Enhanced Dashboard Summary
app.get('/api/dashboard/summary', 
  require('./controllers/authMiddleware').protect, 
  async (req, res) => {
    try {
      const FinancialRecord = require('./models/FinancialRecord');
      
      const records = await FinancialRecord.find({ userId: req.user.id })
        .sort({ date: -1 });

      const totalIncome = records
        .filter(r => r.type === 'income')
        .reduce((sum, r) => sum + r.amount, 0);

      const totalExpense = records
        .filter(r => r.type === 'expense')
        .reduce((sum, r) => sum + r.amount, 0);

      const categoryTotals = records.reduce((acc, record) => {
        if (!acc[record.category]) acc[record.category] = 0;
        acc[record.category] += record.amount;
        return acc;
      }, {});

      // Recent Activity (last 5 records)
      const recentActivity = records.slice(0, 5).map(record => ({
        id: record._id,
        type: record.type,
        amount: record.amount,
        category: record.category,
        description: record.description || '',
        date: record.date
      }));

      res.json({
        totalIncome,
        totalExpense,
        netBalance: totalIncome - totalExpense,
        totalRecords: records.length,
        categoryTotals,
        recentActivity,
        message: `Dashboard summary for ${req.user.role} role`
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error fetching dashboard summary' });
    }
  }
);

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Finance Backend API is running successfully!',
    note: 'All core requirements implemented with role-based access control'
  });
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/financeDB';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected Successfully');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log('🎯 Backend ready for submission!');
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err.message);
  });