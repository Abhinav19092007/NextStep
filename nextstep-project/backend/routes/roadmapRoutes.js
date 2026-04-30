const express = require('express');
const router = express.Router();
const roadmapController = require('../controllers/roadmapController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', roadmapController.getAllRoadmaps);
router.get('/:careerId', roadmapController.getRoadmap);
router.get('/:roadmapId/milestones/:milestoneId', roadmapController.getMilestone);

// Protected routes (Admin only for modifications)
router.post('/', protect, authorize('admin'), roadmapController.createRoadmap);
router.put('/:id', protect, authorize('admin'), roadmapController.updateRoadmap);
router.delete('/:id', protect, authorize('admin'), roadmapController.deleteRoadmap);

module.exports = router;