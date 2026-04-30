const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Career = require('./models/Career');
const Roadmap = require('./models/Roadmap');

// Load env vars
dotenv.config();

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const careers = [
  {
    title: 'Software Developer',
    description: 'Design, develop, and maintain software applications and systems.',
    category: 'engineering',
    icon: '💻',
    salary: { min: 80000, max: 150000, currency: 'USD' },
    growth: 22,
    demandLevel: 'high',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Git', 'SQL'],
    education: ['Bachelor\'s in Computer Science', 'Coding Bootcamp'],
    roadmap: [
      {
        title: 'Learn the Basics',
        description: 'Understand HTML, CSS, and basic JavaScript',
        skills: ['HTML', 'CSS', 'JS Basics']
      },
      {
        title: 'Frontend Frameworks',
        description: 'Learn React, Vue, or Angular',
        skills: ['React', 'Redux', 'Tailwind']
      },
      {
        title: 'Backend & Databases',
        description: 'Learn Node.js, Express, and MongoDB',
        skills: ['Node.js', 'Express', 'MongoDB']
      }
    ]
  },
  {
    title: 'Data Scientist',
    description: 'Analyze complex data sets to help companies make data-driven decisions.',
    category: 'engineering',
    icon: '📊',
    salary: { min: 90000, max: 160000, currency: 'USD' },
    growth: 35,
    demandLevel: 'high',
    skills: ['Python', 'R', 'Machine Learning', 'SQL', 'Data Visualization', 'Statistics'],
    education: ['Master\'s in Data Science', 'Bachelor\'s in Statistics'],
    roadmap: [
      {
        title: 'Mathematics & Statistics',
        description: 'Learn linear algebra, calculus, and probability',
        skills: ['Statistics', 'Linear Algebra']
      },
      {
        title: 'Programming Core',
        description: 'Master Python and data manipulation libraries',
        skills: ['Python', 'Pandas', 'NumPy']
      },
      {
        title: 'Machine Learning',
        description: 'Understand algorithms and model training',
        skills: ['Scikit-Learn', 'TensorFlow', 'Model Evaluation']
      }
    ]
  },
  {
    title: 'UX Designer',
    description: 'Create meaningful and relevant experiences for users.',
    category: 'design',
    icon: '🎨',
    salary: { min: 75000, max: 130000, currency: 'USD' },
    growth: 15,
    demandLevel: 'medium',
    skills: ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'Adobe Creative Suite'],
    education: ['Bachelor\'s in Design', 'HCI Degree'],
    roadmap: [
      {
        title: 'Design Principles',
        description: 'Learn color theory, typography, and layout',
        skills: ['Typography', 'Color Theory']
      },
      {
        title: 'User Research',
        description: 'Understand how to conduct interviews and create personas',
        skills: ['User Interviews', 'Personas']
      },
      {
        title: 'Tools & Prototyping',
        description: 'Master Figma and create interactive prototypes',
        skills: ['Figma', 'Wireframing', 'Prototyping']
      }
    ]
  }
];

const importData = async () => {
  try {
    await Career.deleteMany();
    await Roadmap.deleteMany();

    const createdCareers = await Career.insertMany(careers);

    // Create a standalone Roadmap document for each Career (as required by the model)
    const roadmaps = createdCareers.map(career => ({
      career: career._id,
      title: `${career.title} Comprehensive Roadmap`,
      description: `A step-by-step guide to becoming a ${career.title}`,
      milestones: career.roadmap.map((step, index) => ({
        order: index + 1,
        title: step.title,
        description: step.description,
        skills: step.skills
      })),
      isActive: true
    }));

    await Roadmap.insertMany(roadmaps);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
