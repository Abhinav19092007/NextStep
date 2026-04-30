const express = require('express');
const router = express.Router();
const careerController = require('../controllers/careerController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', careerController.getCareers);
router.get('/search', careerController.searchCareers);
router.get('/category/:category', careerController.getCareersByCategory);
router.get('/:id', careerController.getCareer);
router.post('/recommend', careerController.getRecommendations);

// Protected routes (Admin only)
router.post('/', protect, authorize('admin'), careerController.createCareer);
router.put('/:id', protect, authorize('admin'), careerController.updateCareer);
router.delete('/:id', protect, authorize('admin'), careerController.deleteCareer);

module.exports = router;