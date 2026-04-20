const express = require('express');
const { whatsappWebhook } = require('../controllers/webhookController');

const router = express.Router();

router.post('/whatsapp', whatsappWebhook);

module.exports = router;
