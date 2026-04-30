const Career = require('../models/Career');

// @desc    Get all careers
// @route   GET /api/careers
// @access  Public
exports.getCareers = async (req, res) => {
  try {
    const { category, search, sort, limit = 20, page = 1 } = req.query;
    
    let query = { isActive: true };
    
    // Filter by category
    if (category && category !== 'all') {
      query.category = category;
    }
    
    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    // Sorting
    let sortOption = { createdAt: -1 };
    if (sort === 'title') sortOption = { title: 1 };
    if (sort === 'demand') sortOption = { marketDemand: -1 };
    
    const careers = await Career.find(query)
      .sort(sortOption)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .select('-roadmap'); // Exclude full roadmap for listing
    
    const total = await Career.countDocuments(query);
    
    res.status(200).json({
      success: true,
      count: careers.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      data: careers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single career
// @route   GET /api/careers/:id
// @access  Public
exports.getCareer = async (req, res) => {
  try {
    const career = await Career.findById(req.params.id)
      .populate('relatedCareers', 'title icon category description');
    
    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: career
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get careers by category
// @route   GET /api/careers/category/:category
// @access  Public
exports.getCareersByCategory = async (req, res) => {
  try {
    const careers = await Career.find({
      category: req.params.category,
      isActive: true
    }).select('-roadmap');
    
    res.status(200).json({
      success: true,
      count: careers.length,
      data: careers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Search careers
// @route   GET /api/careers/search
// @access  Public
exports.searchCareers = async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }
    
    const careers = await Career.find({
      isActive: true,
      $or: [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { tags: { $in: [new RegExp(q, 'i')] } },
        { 'jobRoles.title': { $regex: q, $options: 'i' } }
      ]
    }).select('-roadmap');
    
    res.status(200).json({
      success: true,
      count: careers.length,
      data: careers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get career recommendations
// @route   POST /api/careers/recommend
// @access  Public
exports.getRecommendations = async (req, res) => {
  try {
    const { educationLevel, stream, interests, skills } = req.body;
    
    // Build match criteria
    let matchQuery = { isActive: true };
    
    // Category mapping based on stream
    const categoryMap = {
      'science-pcm': ['engineering'],
      'science-pcb': ['medical'],
      'commerce': ['business'],
      'arts': ['creative', 'academic'],
      'btech': ['engineering'],
      'bba': ['business'],
      'bsc': ['engineering', 'academic'],
      'bcom': ['business'],
      'ba': ['creative', 'academic'],
      'mbbs': ['medical']
    };
    
    // Add category filter if stream is provided
    if (stream && categoryMap[stream]) {
      matchQuery.category = { $in: categoryMap[stream] };
    }
    
    const careers = await Career.find(matchQuery);
    
    // Calculate match score for each career
    const scoredCareers = careers.map(career => {
      let score = 50; // Base score
      
      // Interest matching
      if (interests && interests.length > 0) {
        const interestMatch = interests.filter(interest => 
          career.tags.some(tag => 
            tag.toLowerCase().includes(interest.toLowerCase())
          ) ||
          career.category.toLowerCase().includes(interest.toLowerCase())
        ).length;
        score += interestMatch * 10;
      }
      
      // Skill matching
      if (skills && skills.length > 0) {
        const skillMatch = skills.filter(skill =>
          career.skills.some(s =>
            s.name.toLowerCase().includes(skill.toLowerCase())
          )
        ).length;
        score += skillMatch * 8;
      }
      
      // Market demand boost
      if (career.marketDemand === 'high') score += 15;
      if (career.marketDemand === 'emerging') score += 10;
      
      // Cap score at 98
      score = Math.min(score, 98);
      
      return {
        ...career.toObject(),
        matchScore: score
      };
    });
    
    // Sort by match score
    scoredCareers.sort((a, b) => b.matchScore - a.matchScore);
    
    // Return top 5 recommendations
    const recommendations = scoredCareers.slice(0, 5);
    
    res.status(200).json({
      success: true,
      count: recommendations.length,
      data: recommendations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new career (Admin)
// @route   POST /api/careers
// @access  Private/Admin
exports.createCareer = async (req, res) => {
  try {
    const career = await Career.create(req.body);
    
    res.status(201).json({
      success: true,
      data: career
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update career (Admin)
// @route   PUT /api/careers/:id
// @access  Private/Admin
exports.updateCareer = async (req, res) => {
  try {
    const career = await Career.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: career
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete career (Admin)
// @route   DELETE /api/careers/:id
// @access  Private/Admin
exports.deleteCareer = async (req, res) => {
  try {
    const career = await Career.findByIdAndDelete(req.params.id);
    
    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Career deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};