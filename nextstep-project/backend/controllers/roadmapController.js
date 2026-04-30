const Roadmap = require('../models/Roadmap');
const Career = require('../models/Career');

// @desc    Get roadmap for a career
// @route   GET /api/roadmaps/:careerId
// @access  Public
exports.getRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findOne({
      career: req.params.careerId,
      isActive: true
    }).populate('career', 'title icon category');
    
    if (!roadmap) {
      // Return career's embedded roadmap if no separate roadmap exists
      const career = await Career.findById(req.params.careerId);
      if (!career) {
        return res.status(404).json({
          success: false,
          message: 'Career not found'
        });
      }
      
      // Create formatted roadmap from career data
      const formattedRoadmap = {
        career: {
          _id: career._id,
          title: career.title,
          icon: career.icon,
          category: career.category
        },
        title: `${career.title} Career Roadmap`,
        description: career.description,
        milestones: career.roadmap.map((step, index) => ({
          order: index + 1,
          title: step.title,
          description: step.description,
          skills: step.skills || []
        }))
      };
      
      return res.status(200).json({
        success: true,
        data: formattedRoadmap
      });
    }
    
    res.status(200).json({
      success: true,
      data: roadmap
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all roadmaps
// @route   GET /api/roadmaps
// @access  Public
exports.getAllRoadmaps = async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ isActive: true })
      .populate('career', 'title icon category')
      .select('-milestones.resources');
    
    res.status(200).json({
      success: true,
      count: roadmaps.length,
      data: roadmaps
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create roadmap
// @route   POST /api/roadmaps
// @access  Private/Admin
exports.createRoadmap = async (req, res) => {
  try {
    const { careerId } = req.body;
    
    // Verify career exists
    const career = await Career.findById(careerId);
    if (!career) {
      return res.status(404).json({
        success: false,
        message: 'Career not found'
      });
    }
    
    // Check if roadmap already exists
    const existingRoadmap = await Roadmap.findOne({ career: careerId });
    if (existingRoadmap) {
      return res.status(400).json({
        success: false,
        message: 'Roadmap already exists for this career'
      });
    }
    
    const roadmap = await Roadmap.create({
      ...req.body,
      career: careerId,
      createdBy: req.user?.id
    });
    
    res.status(201).json({
      success: true,
      data: roadmap
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update roadmap
// @route   PUT /api/roadmaps/:id
// @access  Private/Admin
exports.updateRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: 'Roadmap not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: roadmap
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete roadmap
// @route   DELETE /api/roadmaps/:id
// @access  Private/Admin
exports.deleteRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findByIdAndDelete(req.params.id);
    
    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: 'Roadmap not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Roadmap deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get milestone details
// @route   GET /api/roadmaps/:roadmapId/milestones/:milestoneId
// @access  Public
exports.getMilestone = async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.roadmapId);
    
    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: 'Roadmap not found'
      });
    }
    
    const milestone = roadmap.milestones.id(req.params.milestoneId);
    
    if (!milestone) {
      return res.status(404).json({
        success: false,
        message: 'Milestone not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: milestone
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};