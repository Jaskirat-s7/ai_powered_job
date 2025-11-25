const Job = require('../models/Job');
const mongoose = require('mongoose');

exports.getDashboardStats = async (userId) => {
    const userObjectId = new mongoose.Types.ObjectId(userId);

    // 1. Status Distribution
    const statusStats = await Job.aggregate([
        { $match: { user: userObjectId } },
        { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // 2. Applications Over Time (Last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const applicationsOverTime = await Job.aggregate([
        {
            $match: {
                user: userObjectId,
                createdAt: { $gte: sixMonthsAgo }
            }
        },
        {
            $group: {
                _id: {
                    month: { $month: '$createdAt' },
                    year: { $year: '$createdAt' }
                },
                count: { $sum: 1 }
            }
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // 3. Total Applications
    const totalApplications = await Job.countDocuments({ user: userId });

    // 4. Interview Rate
    const interviews = await Job.countDocuments({
        user: userId,
        status: { $in: ['interviewing', 'offer'] }
    });

    const interviewRate = totalApplications > 0
        ? ((interviews / totalApplications) * 100).toFixed(1)
        : 0;

    return {
        statusStats,
        applicationsOverTime,
        kpis: {
            totalApplications,
            interviews,
            interviewRate
        }
    };
};
