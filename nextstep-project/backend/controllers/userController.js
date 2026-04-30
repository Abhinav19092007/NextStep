const User = require('../models/User');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const fs = require('fs');

let firebaseAdmin = null;
function getFirebaseAdmin() {
  if (firebaseAdmin) return firebaseAdmin;
  // Lazy load so local-only setups still work
  // eslint-disable-next-line global-require
  firebaseAdmin = require('firebase-admin');
  return firebaseAdmin;
}

function initFirebaseAdmin() {
  const admin = getFirebaseAdmin();
  if (admin.apps?.length) return admin;

  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  const serviceAccountJson = serviceAccountPath
    ? fs.readFileSync(serviceAccountPath, 'utf8')
    : process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

  if (!serviceAccountJson) {
    throw new Error('Missing FIREBASE_SERVICE_ACCOUNT_PATH or FIREBASE_SERVICE_ACCOUNT_JSON in backend .env');
  }

  let parsed;
  try {
    parsed = JSON.parse(serviceAccountJson);
  } catch (e) {
    throw new Error('Firebase service account configuration must be valid JSON');
  }

  admin.initializeApp({
    credential: admin.credential.cert(parsed)
  });

  return admin;
}

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// @desc    Register user
// @route   POST /api/users/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password, educationLevel, stream } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }
    
    // Create user
    const user = await User.create({
      name,
      email,
      password,
      educationLevel,
      stream,
      authProvider: 'local'
    });
    
    // Generate token
    const token = generateToken(user._id);
    
    res.status(201).json({
      success: true,
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        educationLevel: user.educationLevel,
        stream: user.stream
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    OAuth login/register via Firebase ID token
// @route   POST /api/users/oauth
// @access  Public
exports.oauth = async (req, res) => {
  try {
    const { idToken } = req.body;
    if (!idToken) {
      return res.status(400).json({ success: false, message: 'idToken is required' });
    }

    const admin = initFirebaseAdmin();
    const decoded = await admin.auth().verifyIdToken(idToken);

    const email = decoded.email;
    const name = decoded.name || decoded.email?.split('@')?.[0] || 'User';
    const firebaseUid = decoded.uid;

    if (!email) {
      return res.status(400).json({ success: false, message: 'OAuth account has no email' });
    }

    const provider =
      decoded.firebase?.sign_in_provider === 'google.com'
        ? 'google'
        : 'local';

    let user = await User.findOne({ email });
    if (!user) {
      // password is optional for oauth users; still set random string for safety
      const randomPassword = crypto.randomBytes(24).toString('hex');
      user = await User.create({
        name,
        email,
        password: randomPassword,
        authProvider: provider,
        firebaseUid,
        educationLevel: '12th',
        stream: ''
      });
    } else {
      const update = {};
      if (!user.firebaseUid) update.firebaseUid = firebaseUid;
      if (user.authProvider === 'local' && provider !== 'local') update.authProvider = provider;
      if (Object.keys(update).length) {
        user = await User.findByIdAndUpdate(user._id, update, { new: true });
      }
    }

    const token = generateToken(user._id);
    return res.status(200).json({
      success: true,
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        educationLevel: user.educationLevel,
        stream: user.stream
      }
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message || 'OAuth failed'
    });
  }
};

// @desc    Login user
// @route   POST /api/users/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Validate email and password
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }
    
    // Find user
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Generate token
    const token = generateToken(user._id);
    
    res.status(200).json({
      success: true,
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        educationLevel: user.educationLevel,
        stream: user.stream,
        interests: user.interests,
        skills: user.skills
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get current user profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('savedCareers', 'title icon category description');
    
    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { name, educationLevel, stream, interests, skills } = req.body;
    
    const updateData = {};
    if (name) updateData.name = name;
    if (educationLevel) updateData.educationLevel = educationLevel;
    if (stream) updateData.stream = stream;
    if (interests) updateData.interests = interests;
    if (skills) updateData.skills = skills;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Save career to user's list
// @route   POST /api/users/save-career/:careerId
// @access  Private
exports.saveCareer = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    // Check if already saved
    if (user.savedCareers.includes(req.params.careerId)) {
      return res.status(400).json({
        success: false,
        message: 'Career already saved'
      });
    }
    
    user.savedCareers.push(req.params.careerId);
    await user.save();
    
    res.status(200).json({
      success: true,
      message: 'Career saved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Remove saved career
// @route   DELETE /api/users/saved-careers/:careerId
// @access  Private
exports.removeSavedCareer = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    user.savedCareers = user.savedCareers.filter(
      career => career.toString() !== req.params.careerId
    );
    
    await user.save();
    
    res.status(200).json({
      success: true,
      message: 'Career removed from saved list'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get saved careers
// @route   GET /api/users/saved-careers
// @access  Private
exports.getSavedCareers = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('savedCareers');
    
    res.status(200).json({
      success: true,
      count: user.savedCareers.length,
      data: user.savedCareers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update career progress
// @route   PUT /api/users/career-progress/:careerId
// @access  Private
exports.updateCareerProgress = async (req, res) => {
  try {
    const { stepId, completed } = req.body;
    const user = await User.findById(req.user.id);
    
    let progress = user.careerProgress.find(
      p => p.careerId.toString() === req.params.careerId
    );
    
    if (!progress) {
      // Create new progress
      progress = {
        careerId: req.params.careerId,
        currentStep: 0,
        completedSteps: []
      };
      user.careerProgress.push(progress);
    }
    
    if (completed && !progress.completedSteps.includes(stepId)) {
      progress.completedSteps.push(stepId);
    } else if (!completed) {
      progress.completedSteps = progress.completedSteps.filter(s => s !== stepId);
    }
    
    await user.save();
    
    res.status(200).json({
      success: true,
      message: 'Progress updated',
      data: progress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
