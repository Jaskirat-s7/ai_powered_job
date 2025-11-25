const express = require('express');
const { check } = require('express-validator');
const {
    getJobs,
    getJob,
    createJob,
    updateJob,
    deleteJob
} = require('../controllers/job.controller');
const { protect } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use(protect); // Protect all routes

router
    .route('/')
    .get(getJobs)
    .post(
        [
            check('title', 'Title is required').not().isEmpty(),
            check('company', 'Company is required').not().isEmpty(),
            check('status', 'Status is required').not().isEmpty()
        ],
        createJob
    );

router
    .route('/:id')
    .get(getJob)
    .put(updateJob)
    .delete(deleteJob);

module.exports = router;
