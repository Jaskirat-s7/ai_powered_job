const analyticsService = require('../services/analytics.service');

// @desc    Get dashboard analytics
// @route   GET /api/analytics/dashboard
// @access  Private
exports.getDashboardAnalytics = async (req, res) => {
    try {
        const stats = await analyticsService.getDashboardStats(req.user.id);

        res.status(200).json({
            success: true,
            data: stats
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
