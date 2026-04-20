const express = require('express');
const { getLeads, getStats } = require('../controllers/leadController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/leads', authMiddleware, getLeads);
router.get('/stats', authMiddleware, getStats);

module.exports = router;
