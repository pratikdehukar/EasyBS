const Lead = require('../models/Lead');

exports.getLeads = async (_req, res) => {
  try {
    const leads = await Lead.find().sort({ timestamp: -1 });
    return res.json(leads);
  } catch (error) {
    return res.status(500).json({ message: 'Server error while fetching leads' });
  }
};

exports.getStats = async (_req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const todayLeads = await Lead.countDocuments({
      timestamp: { $gte: startOfToday },
    });

    return res.json({ totalLeads, todayLeads });
  } catch (error) {
    return res.status(500).json({ message: 'Server error while fetching stats' });
  }
};
