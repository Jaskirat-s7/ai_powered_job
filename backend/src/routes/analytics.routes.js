const express = require('express');
const { getDashboardAnalytics } = require('../controllers/analytics.controller');
const { protect } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(protect);

router.get('/dashboard', getDashboardAnalytics);

module.exports = router;
