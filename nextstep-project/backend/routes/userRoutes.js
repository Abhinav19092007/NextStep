const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/register', userController.register);
router.post('/login', userController.login);
router.post('/oauth', userController.oauth);

// Protected routes
router.get('/profile', protect, userController.getProfile);
router.put('/profile', protect, userController.updateProfile);
router.post('/save-career/:careerId', protect, userController.saveCareer);
router.delete('/saved-careers/:careerId', protect, userController.removeSavedCareer);
router.get('/saved-careers', protect, userController.getSavedCareers);
router.put('/career-progress/:careerId', protect, userController.updateCareerProgress);

module.exports = router;