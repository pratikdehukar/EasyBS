const twilio = require('twilio');
const Lead = require('../models/Lead');

const autoReply = (incomingMessage) => {
  const msg = incomingMessage.trim().toLowerCase();

  if (msg.includes('hi')) {
    return 'Welcome! Reply 1 for services, 2 for support';
  }

  if (msg === '1') {
    return 'We offer web development and automation services.';
  }

  if (msg === '2') {
    return 'Please describe your issue.';
  }

  return 'Thanks for your message. We will get back to you soon.';
};

exports.whatsappWebhook = async (req, res) => {
  try {
    const sender = req.body.From || 'Unknown';
    const messageBody = req.body.Body || '';
    const profileName = req.body.ProfileName || 'Unknown';

    await Lead.create({
      name: profileName,
      phone: sender,
      message: messageBody,
    });

    const replyText = autoReply(messageBody);

    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message(replyText);

    res.type('text/xml');
    return res.send(twiml.toString());
  } catch (error) {
    console.error('Webhook error:', error.message);
    return res.status(500).send('Error handling WhatsApp webhook');
  }
};
