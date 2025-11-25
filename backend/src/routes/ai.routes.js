const express = require('express');
const { matchJob } = require('../controllers/ai.controller');
const { protect } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(protect);

router.post('/job/:id', matchJob);

module.exports = router;
