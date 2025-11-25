const Job = require('../models/Job');
const User = require('../models/User');
const aiService = require('../services/ai.service');

// @desc    Match job with user profile
// @route   POST /api/match/job/:id
// @access  Private
exports.matchJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        const user = await User.findById(req.user.id);

        // Construct a profile object for the AI
        const userProfile = {
            skills: user.skills,
            // In a real app, we would have more fields like experience, bio, etc.
            experience: "Full Stack Developer with 3 years experience"
        };

        const matchResult = await aiService.analyzeJobMatch(userProfile, job.description);

        res.status(200).json({
            success: true,
            data: matchResult
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
