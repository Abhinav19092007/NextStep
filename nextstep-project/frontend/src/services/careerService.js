// Career Service - Handles all career-related data and recommendations

const careers = [
  {
    id: 1,
    title: 'Software Developer',
    icon: '💻',
    category: 'engineering',
    description: 'Design, develop, and maintain software applications. Work with various programming languages and frameworks to build innovative solutions.',
    requiredQualifications: [
      'B.Tech/B.E. in Computer Science or related field',
      'Strong programming fundamentals',
      'Knowledge of data structures and algorithms',
      'Proficiency in at least one programming language'
    ],
    jobRoles: ['Software Engineer', 'Full Stack Developer', 'Backend Developer', 'Frontend Developer'],
    skills: ['Programming', 'Problem Solving', 'System Design', 'Version Control', 'Testing'],
    roadmap: [
      { title: 'Learn Programming Fundamentals', description: 'Master basics of programming with languages like Python, Java, or JavaScript' },
      { title: 'Data Structures & Algorithms', description: 'Understand core concepts of DSA for efficient problem solving' },
      { title: 'Web Development', description: 'Learn frontend and backend technologies' },
      { title: 'Build Projects', description: 'Create portfolio projects to showcase your skills' },
      { title: 'Apply for Jobs', description: 'Start applying for internships and full-time positions' }
    ]
  },
  {
    id: 2,
    title: 'Data Scientist',
    icon: '📊',
    category: 'engineering',
    description: 'Analyze complex data sets to extract insights and support decision-making. Use statistical methods and machine learning techniques.',
    requiredQualifications: [
      'B.Tech/B.Sc. in Mathematics, Statistics, or Computer Science',
      'Strong analytical and mathematical skills',
      'Knowledge of statistics and probability',
      'Programming skills in Python/R'
    ],
    jobRoles: ['Data Analyst', 'Machine Learning Engineer', 'AI Researcher', 'Business Intelligence Analyst'],
    skills: ['Statistics', 'Machine Learning', 'Python/R', 'Data Visualization', 'SQL'],
    roadmap: [
      { title: 'Mathematics & Statistics', description: 'Build strong foundation in linear algebra, calculus, and statistics' },
      { title: 'Programming', description: 'Learn Python and essential libraries like Pandas, NumPy, Scikit-learn' },
      { title: 'Machine Learning', description: 'Understand ML algorithms and deep learning concepts' },
      { title: 'Data Projects', description: 'Work on real-world datasets and build portfolio' },
      { title: 'Specialization', description: 'Choose domain expertise (NLP, Computer Vision, etc.)' }
    ]
  },
  {
    id: 3,
    title: 'Doctor/Physician',
    icon: '⚕️',
    category: 'medical',
    description: 'Diagnose and treat patients, prescribe medications, and provide medical care. Specialize in various medical fields.',
    requiredQualifications: [
      'MBBS degree from recognized medical college',
      'Completion of internship',
      'Registration with Medical Council',
      'Post-graduation for specialization'
    ],
    jobRoles: ['General Physician', 'Surgeon', 'Specialist Doctor', 'Medical Researcher'],
    skills: ['Medical Knowledge', 'Patient Care', 'Diagnosis', 'Communication', 'Critical Thinking'],
    roadmap: [
      { title: 'NEET Preparation', description: 'Prepare for medical entrance examination' },
      { title: 'MBBS', description: 'Complete 5.5 years of medical education including internship' },
      { title: 'PG Entrance', description: 'Prepare for post-graduation specialization' },
      { title: 'Residency', description: 'Complete residency program in chosen specialty' },
      { title: 'Practice', description: 'Start medical practice or join hospital' }
    ]
  },
  {
    id: 4,
    title: 'Business Analyst',
    icon: '📈',
    category: 'business',
    description: 'Analyze business processes, identify improvements, and help organizations make data-driven decisions.',
    requiredQualifications: [
      'BBA/B.Com or related degree',
      'MBA preferred for senior roles',
      'Analytical thinking abilities',
      'Communication skills'
    ],
    jobRoles: ['Business Analyst', 'Process Analyst', 'Management Consultant', 'Product Analyst'],
    skills: ['Data Analysis', 'Communication', 'Problem Solving', 'SQL', 'Visualization Tools'],
    roadmap: [
      { title: 'Business Fundamentals', description: 'Learn business processes and management concepts' },
      { title: 'Analytical Skills', description: 'Master Excel, SQL, and data analysis' },
      { title: 'Domain Knowledge', description: 'Gain expertise in specific industry domain' },
      { title: 'Certifications', description: 'Get certified in business analysis (CBAP, etc.)' },
      { title: 'Experience', description: 'Build experience through projects and internships' }
    ]
  },
  {
    id: 5,
    title: 'UX/UI Designer',
    icon: '🎨',
    category: 'creative',
    description: 'Design user-friendly interfaces and experiences for digital products. Combine aesthetics with functionality.',
    requiredQualifications: [
      'Degree in Design, Fine Arts, or related field',
      'Portfolio showcasing design work',
      'Understanding of user-centered design',
      'Proficiency in design tools'
    ],
    jobRoles: ['UX Designer', 'UI Designer', 'Product Designer', 'Interaction Designer'],
    skills: ['Design Thinking', 'Figma/Sketch', 'User Research', 'Prototyping', 'Visual Design'],
    roadmap: [
      { title: 'Design Fundamentals', description: 'Learn color theory, typography, and layout principles' },
      { title: 'Design Tools', description: 'Master Figma, Adobe XD, and prototyping tools' },
      { title: 'User Research', description: 'Understand user behavior and research methods' },
      { title: 'Build Portfolio', description: 'Create case studies showcasing your design process' },
      { title: 'Job Search', description: 'Apply for design roles and freelance projects' }
    ]
  },
  {
    id: 6,
    title: 'Civil Engineer',
    icon: '🏗️',
    category: 'engineering',
    description: 'Design and supervise construction projects including buildings, roads, bridges, and infrastructure.',
    requiredQualifications: [
      'B.Tech/B.E. in Civil Engineering',
      'Knowledge of construction materials',
      'Understanding of structural design',
      'CAD software proficiency'
    ],
    jobRoles: ['Site Engineer', 'Structural Engineer', 'Project Manager', 'Urban Planner'],
    skills: ['Structural Analysis', 'AutoCAD', 'Project Management', 'Surveying', 'Construction'],
    roadmap: [
      { title: 'Engineering Degree', description: 'Complete B.Tech in Civil Engineering' },
      { title: 'Software Skills', description: 'Learn AutoCAD, Staad Pro, and other design software' },
      { title: 'Internship', description: 'Gain field experience through internships' },
      { title: 'GATE/Job', description: 'Prepare for GATE or apply for jobs' },
      { title: 'Specialization', description: 'Choose specialization like structural, geotechnical' }
    ]
  },
  {
    id: 7,
    title: 'Digital Marketing Specialist',
    icon: '📱',
    category: 'business',
    description: 'Plan and execute digital marketing campaigns across various online platforms to reach target audiences.',
    requiredQualifications: [
      'Bachelor\'s degree in Marketing or related field',
      'Understanding of digital platforms',
      'Content creation skills',
      'Analytics knowledge'
    ],
    jobRoles: ['SEO Specialist', 'Social Media Manager', 'Content Marketer', 'Growth Marketer'],
    skills: ['SEO/SEM', 'Social Media', 'Content Marketing', 'Google Analytics', 'Paid Advertising'],
    roadmap: [
      { title: 'Marketing Basics', description: 'Learn fundamentals of marketing and consumer behavior' },
      { title: 'Digital Channels', description: 'Master SEO, SEM, social media, and email marketing' },
      { title: 'Tools & Analytics', description: 'Learn Google Analytics, Ads, and marketing tools' },
      { title: 'Certifications', description: 'Get Google, HubSpot, and Facebook certifications' },
      { title: 'Build Campaigns', description: 'Create and manage real marketing campaigns' }
    ]
  },
  {
    id: 8,
    title: 'Research Scientist',
    icon: '🔬',
    category: 'academic',
    description: 'Conduct research in scientific fields, develop new theories, and contribute to academic knowledge.',
    requiredQualifications: [
      'M.Sc. or Ph.D. in relevant field',
      'Strong research methodology',
      'Publication record',
      'Analytical thinking'
    ],
    jobRoles: ['Research Associate', 'Postdoctoral Fellow', 'Principal Investigator', 'Lab Manager'],
    skills: ['Research Methods', 'Data Analysis', 'Scientific Writing', 'Lab Techniques', 'Critical Thinking'],
    roadmap: [
      { title: 'Bachelor\'s Degree', description: 'Complete B.Sc. in chosen science field' },
      { title: 'Master\'s Degree', description: 'Pursue M.Sc. with specialization' },
      { title: 'Research Experience', description: 'Work on research projects and publish papers' },
      { title: 'Ph.D.', description: 'Doctoral research in specialized area' },
      { title: 'Post-doc/Faculty', description: 'Post-doctoral research or academic position' }
    ]
  },
  {
    id: 9,
    title: 'Chartered Accountant',
    icon: '💰',
    category: 'business',
    description: 'Manage financial accounts, audit organizations, and provide financial advice to businesses.',
    requiredQualifications: [
      'CA qualification from ICAI',
      'Articleship completion',
      'Strong accounting knowledge',
      'Ethical standards'
    ],
    jobRoles: ['Auditor', 'Tax Consultant', 'Financial Advisor', 'CFO'],
    skills: ['Accounting', 'Taxation', 'Auditing', 'Financial Analysis', 'Compliance'],
    roadmap: [
      { title: 'CA Foundation', description: 'Clear CA Foundation exam after 12th or graduation' },
      { title: 'CA Intermediate', description: 'Pass intermediate level examinations' },
      { title: 'Articleship', description: 'Complete 3 years of practical training' },
      { title: 'CA Final', description: 'Clear CA Final examination' },
      { title: 'Membership', description: 'Register with ICAI and start practice' }
    ]
  },
  {
    id: 10,
    title: 'Lawyer/Legal Professional',
    icon: '⚖️',
    category: 'academic',
    description: 'Provide legal advice, represent clients in court, and handle legal documentation and contracts.',
    requiredQualifications: [
      'LL.B. (3-year) or B.A. LL.B. (5-year)',
      'Enrollment with Bar Council',
      'Strong analytical skills',
      'Communication abilities'
    ],
    jobRoles: ['Corporate Lawyer', 'Litigation Lawyer', 'Legal Advisor', 'Judge'],
    skills: ['Legal Research', 'Drafting', 'Argumentation', 'Negotiation', 'Critical Analysis'],
    roadmap: [
      { title: 'Law Entrance', description: 'Prepare for CLAT or other law entrance exams' },
      { title: 'Law Degree', description: 'Complete LL.B. or integrated B.A. LL.B.' },
      { title: 'Internship', description: 'Intern with law firms or senior advocates' },
      { title: 'Bar Exam', description: 'Clear AIBE and enroll with Bar Council' },
      { title: 'Practice', description: 'Start practice or join corporate legal team' }
    ]
  },
  {
    id: 11,
    title: 'Mechanical Engineer',
    icon: '⚙️',
    category: 'engineering',
    description: 'Design, develop, and test mechanical devices and systems. Work in manufacturing, automotive, and aerospace industries.',
    requiredQualifications: [
      'B.Tech/B.E. in Mechanical Engineering',
      'Knowledge of mechanics and thermodynamics',
      'CAD/CAM proficiency',
      'Problem-solving abilities'
    ],
    jobRoles: ['Design Engineer', 'Production Engineer', 'Quality Engineer', 'R&D Engineer'],
    skills: ['CAD Software', 'Thermodynamics', 'Manufacturing', 'Materials Science', 'Analysis'],
    roadmap: [
      { title: 'Engineering Degree', description: 'Complete B.Tech in Mechanical Engineering' },
      { title: 'Software Skills', description: 'Learn SolidWorks, CATIA, ANSYS' },
      { title: 'Internship', description: 'Gain industry experience through internships' },
      { title: 'Specialization', description: 'Choose domain: design, manufacturing, or R&D' },
      { title: 'GATE/Job', description: 'Prepare for GATE or apply for positions' }
    ]
  },
  {
    id: 12,
    title: 'Graphic Designer',
    icon: '🎭',
    category: 'creative',
    description: 'Create visual content for print and digital media. Design logos, brochures, websites, and marketing materials.',
    requiredQualifications: [
      'Degree/Diploma in Graphic Design',
      'Strong portfolio',
      'Proficiency in design software',
      'Creative thinking'
    ],
    jobRoles: ['Graphic Designer', 'Art Director', 'Brand Designer', 'Visual Designer'],
    skills: ['Adobe Creative Suite', 'Typography', 'Color Theory', 'Layout Design', 'Branding'],
    roadmap: [
      { title: 'Design Basics', description: 'Learn design principles, color, and typography' },
      { title: 'Software Mastery', description: 'Master Photoshop, Illustrator, and InDesign' },
      { title: 'Build Portfolio', description: 'Create diverse portfolio projects' },
      { title: 'Freelance/Job', description: 'Start freelancing or join design agency' },
      { title: 'Specialization', description: 'Focus on branding, UI, or motion graphics' }
    ]
  },
  {
    id: 13,
    title: 'Cybersecurity Analyst',
    icon: '🛡️',
    category: 'engineering',
    description: 'Protect computer systems, networks, and data from attacks. Investigate threats, monitor security tools, and improve digital safety.',
    requiredQualifications: [
      'B.Tech/B.Sc. in Computer Science, IT, or related field',
      'Networking and operating system fundamentals',
      'Security tools and threat analysis knowledge',
      'Ethical hacking or cybersecurity certification preferred'
    ],
    jobRoles: ['Security Analyst', 'SOC Analyst', 'Ethical Hacker', 'Cloud Security Engineer'],
    skills: ['Networking', 'Problem Solving', 'Linux', 'Risk Analysis', 'Security Tools'],
    roadmap: [
      { title: 'Learn Networking Basics', description: 'Understand TCP/IP, DNS, firewalls, and common network protocols' },
      { title: 'Build Security Foundations', description: 'Study vulnerabilities, malware, authentication, and encryption' },
      { title: 'Practice Labs', description: 'Use platforms like TryHackMe, Hack The Box, or local labs' },
      { title: 'Certifications', description: 'Prepare for Security+, CEH, or cloud security certifications' },
      { title: 'Apply for SOC Roles', description: 'Start with internships or entry-level security monitoring roles' }
    ]
  },
  {
    id: 14,
    title: 'Nurse',
    icon: '🩺',
    category: 'medical',
    description: 'Provide patient care, support doctors, monitor health conditions, and educate families in hospitals, clinics, and community settings.',
    requiredQualifications: [
      'B.Sc. Nursing, GNM, or ANM qualification',
      'Registration with nursing council',
      'Clinical training experience',
      'Strong empathy and communication skills'
    ],
    jobRoles: ['Staff Nurse', 'Critical Care Nurse', 'Community Health Nurse', 'Nurse Educator'],
    skills: ['Patient Care', 'Communication', 'Clinical Skills', 'Teamwork', 'Adaptability'],
    roadmap: [
      { title: 'Choose Nursing Program', description: 'Select B.Sc. Nursing, GNM, or ANM based on eligibility' },
      { title: 'Clinical Training', description: 'Complete practical rotations in hospitals and clinics' },
      { title: 'Council Registration', description: 'Register with the state nursing council' },
      { title: 'Specialize', description: 'Build skills in ICU, pediatrics, emergency, or community health' },
      { title: 'Start Practice', description: 'Join hospitals, clinics, NGOs, or public health programs' }
    ]
  },
  {
    id: 15,
    title: 'Clinical Psychologist',
    icon: '🧠',
    category: 'medical',
    description: 'Assess mental health, provide therapy, and help people manage emotional, behavioral, and psychological challenges.',
    requiredQualifications: [
      'B.A./B.Sc. Psychology followed by M.A./M.Sc. Psychology',
      'M.Phil. Clinical Psychology or recognized professional training',
      'Supervised clinical experience',
      'Strong listening and ethical practice'
    ],
    jobRoles: ['Clinical Psychologist', 'Counsellor', 'Mental Health Therapist', 'Rehabilitation Psychologist'],
    skills: ['Communication', 'Empathy', 'Research Methods', 'Critical Thinking', 'Assessment'],
    roadmap: [
      { title: 'Study Psychology', description: 'Complete undergraduate psychology foundations' },
      { title: 'Master Specialization', description: 'Pursue clinical, counselling, or applied psychology' },
      { title: 'Clinical Training', description: 'Gain supervised experience with assessments and therapy' },
      { title: 'Licensing Path', description: 'Meet professional registration requirements' },
      { title: 'Practice or Research', description: 'Work in hospitals, schools, clinics, or mental health organizations' }
    ]
  },
  {
    id: 16,
    title: 'Investment Banker',
    icon: '🏦',
    category: 'business',
    description: 'Advise companies on fundraising, mergers, acquisitions, and financial strategy using strong finance and market analysis.',
    requiredQualifications: [
      'B.Com/BBA/Economics/Finance degree',
      'MBA or CFA preferred for advanced roles',
      'Strong financial modeling skills',
      'Excellent analytical and communication abilities'
    ],
    jobRoles: ['Investment Banking Analyst', 'Equity Research Analyst', 'M&A Associate', 'Corporate Finance Analyst'],
    skills: ['Financial Analysis', 'Excel', 'Valuation', 'Communication', 'Analytical Thinking'],
    roadmap: [
      { title: 'Finance Basics', description: 'Learn accounting, economics, and financial statements' },
      { title: 'Modeling Skills', description: 'Master Excel, valuation, and financial modeling' },
      { title: 'Market Knowledge', description: 'Follow markets, deals, sectors, and business news' },
      { title: 'Internships', description: 'Build experience in finance firms, banks, or startups' },
      { title: 'Apply for Analyst Roles', description: 'Target investment banks, consulting firms, and corporate finance teams' }
    ]
  },
  {
    id: 17,
    title: 'Teacher/Educator',
    icon: '📚',
    category: 'academic',
    description: 'Teach students, design lessons, mentor learners, and help build knowledge, confidence, and curiosity.',
    requiredQualifications: [
      'Bachelor degree in subject area',
      'B.Ed. or relevant teaching qualification',
      'Subject expertise',
      'Classroom management and communication skills'
    ],
    jobRoles: ['School Teacher', 'Subject Tutor', 'Curriculum Designer', 'Academic Coordinator'],
    skills: ['Communication', 'Subject Knowledge', 'Patience', 'Public Speaking', 'Lesson Planning'],
    roadmap: [
      { title: 'Build Subject Expertise', description: 'Complete graduation in your chosen teaching subject' },
      { title: 'Teaching Qualification', description: 'Pursue B.Ed., D.El.Ed., or relevant certification' },
      { title: 'Practice Teaching', description: 'Gain classroom exposure through internships or tutoring' },
      { title: 'Qualifying Exams', description: 'Prepare for CTET, TET, or institution-specific exams' },
      { title: 'Grow as Educator', description: 'Develop lesson plans, digital teaching skills, and mentoring ability' }
    ]
  },
  {
    id: 18,
    title: 'Civil Services Officer',
    icon: '🏛️',
    category: 'academic',
    description: 'Serve in government administration, policy implementation, public welfare, and governance through civil services.',
    requiredQualifications: [
      'Graduation in any discipline',
      'UPSC or state public service exam qualification',
      'Strong general studies preparation',
      'Leadership and ethical decision-making'
    ],
    jobRoles: ['IAS Officer', 'IPS Officer', 'IFS Officer', 'State Civil Services Officer'],
    skills: ['Leadership', 'Communication', 'Public Policy', 'Analytical Thinking', 'Decision Making'],
    roadmap: [
      { title: 'Understand Exam Pattern', description: 'Study prelims, mains, interview, and syllabus requirements' },
      { title: 'Build General Studies', description: 'Prepare polity, history, economy, geography, environment, and current affairs' },
      { title: 'Choose Optional Subject', description: 'Select and deeply prepare one optional subject' },
      { title: 'Practice Writing', description: 'Improve answer writing, essays, and mock interviews' },
      { title: 'Serve and Specialize', description: 'Join training and work across administrative departments' }
    ]
  },
  {
    id: 19,
    title: 'Journalist',
    icon: '📰',
    category: 'creative',
    description: 'Research, report, and communicate news stories across print, TV, digital, audio, and social media platforms.',
    requiredQualifications: [
      'Degree in Journalism, Mass Communication, English, or related field',
      'Strong writing and research skills',
      'News judgement and media ethics',
      'Portfolio of published work preferred'
    ],
    jobRoles: ['Reporter', 'Editor', 'News Producer', 'Digital Journalist'],
    skills: ['Writing', 'Research', 'Communication', 'Interviewing', 'Storytelling'],
    roadmap: [
      { title: 'Learn Media Basics', description: 'Study journalism ethics, reporting formats, and media law' },
      { title: 'Build Writing Portfolio', description: 'Publish articles, blogs, scripts, or campus reports' },
      { title: 'Practice Reporting', description: 'Interview people, verify facts, and cover local stories' },
      { title: 'Learn Digital Tools', description: 'Use CMS platforms, analytics, video, and social publishing tools' },
      { title: 'Join Media Roles', description: 'Apply for internships, newsroom roles, or independent media work' }
    ]
  },
  {
    id: 20,
    title: 'Content Creator',
    icon: '🎬',
    category: 'creative',
    description: 'Create videos, posts, podcasts, newsletters, and educational content for audiences across digital platforms.',
    requiredQualifications: [
      'No fixed degree required, but communication/media training helps',
      'Content portfolio across one or more platforms',
      'Understanding of audience and analytics',
      'Video, writing, or audio production skills'
    ],
    jobRoles: ['Video Creator', 'Social Media Creator', 'Podcast Producer', 'Content Strategist'],
    skills: ['Creativity', 'Storytelling', 'Video Editing', 'Communication', 'Marketing'],
    roadmap: [
      { title: 'Pick a Niche', description: 'Choose education, tech, lifestyle, finance, gaming, or another focused area' },
      { title: 'Learn Production', description: 'Practice scripting, filming, editing, thumbnails, and publishing' },
      { title: 'Build Consistency', description: 'Create a content calendar and publish regularly' },
      { title: 'Study Analytics', description: 'Use metrics to understand audience retention and growth' },
      { title: 'Monetize or Join Teams', description: 'Work with brands, agencies, creators, or media startups' }
    ]
  },
  {
    id: 21,
    title: 'Entrepreneur',
    icon: '🚀',
    category: 'business',
    description: 'Build products, services, or ventures by identifying problems, creating solutions, and leading teams or operations.',
    requiredQualifications: [
      'No fixed degree required',
      'Strong understanding of customers and markets',
      'Basic finance, sales, and operations knowledge',
      'Resilience and leadership ability'
    ],
    jobRoles: ['Startup Founder', 'Small Business Owner', 'Product Founder', 'Social Entrepreneur'],
    skills: ['Leadership', 'Problem Solving', 'Sales', 'Financial Planning', 'Communication'],
    roadmap: [
      { title: 'Find a Problem', description: 'Identify a real customer problem worth solving' },
      { title: 'Validate the Idea', description: 'Interview users, test demand, and study competitors' },
      { title: 'Build MVP', description: 'Create a simple version of the product or service' },
      { title: 'Launch and Learn', description: 'Get early users, collect feedback, and improve quickly' },
      { title: 'Scale Operations', description: 'Build team, marketing, finance, and repeatable systems' }
    ]
  },
  {
    id: 22,
    title: 'Environmental Scientist',
    icon: '🌱',
    category: 'academic',
    description: 'Study environmental problems, climate impact, conservation, pollution, and sustainable development solutions.',
    requiredQualifications: [
      'B.Sc./M.Sc. in Environmental Science, Biology, Chemistry, or Geography',
      'Fieldwork and lab experience',
      'Data analysis and report writing skills',
      'Knowledge of environmental regulations'
    ],
    jobRoles: ['Environmental Consultant', 'Sustainability Analyst', 'Conservation Scientist', 'Climate Researcher'],
    skills: ['Research Methods', 'Data Analysis', 'Fieldwork', 'Scientific Writing', 'Policy Awareness'],
    roadmap: [
      { title: 'Study Science Foundations', description: 'Build biology, chemistry, ecology, and earth science basics' },
      { title: 'Learn Field Methods', description: 'Practice sampling, surveys, mapping, and environmental monitoring' },
      { title: 'Analyze Data', description: 'Use statistics, GIS, and reporting tools' },
      { title: 'Intern with Projects', description: 'Work with NGOs, labs, consultancies, or government projects' },
      { title: 'Specialize', description: 'Focus on climate, conservation, pollution control, or sustainability' }
    ]
  },
  {
    id: 23,
    title: 'Architect',
    icon: '🏢',
    category: 'creative',
    description: 'Design buildings and spaces that balance function, safety, beauty, sustainability, and user needs.',
    requiredQualifications: [
      'B.Arch. from recognized institution',
      'NATA/JEE architecture admission pathway',
      'Design portfolio and studio work',
      'Knowledge of building codes and design software'
    ],
    jobRoles: ['Architect', 'Urban Designer', 'Interior Architect', 'Sustainable Design Consultant'],
    skills: ['Design Thinking', 'Sketching', 'AutoCAD', '3D Modeling', 'Creativity'],
    roadmap: [
      { title: 'Prepare for Entrance', description: 'Prepare for NATA or architecture admission tests' },
      { title: 'Complete B.Arch.', description: 'Study design studios, structures, materials, and planning' },
      { title: 'Master Software', description: 'Learn AutoCAD, Revit, SketchUp, Rhino, and rendering tools' },
      { title: 'Internship', description: 'Work with architecture firms and build a portfolio' },
      { title: 'Register and Practice', description: 'Register as required and grow through projects or specialization' }
    ]
  },
  {
    id: 24,
    title: 'Sports Scientist',
    icon: '🏅',
    category: 'medical',
    description: 'Use physiology, nutrition, biomechanics, and performance data to improve athlete health and performance.',
    requiredQualifications: [
      'Degree in Sports Science, Physiotherapy, Nutrition, or Physical Education',
      'Knowledge of anatomy and exercise physiology',
      'Practical training with athletes',
      'Data and performance testing skills'
    ],
    jobRoles: ['Sports Scientist', 'Strength and Conditioning Coach', 'Performance Analyst', 'Exercise Physiologist'],
    skills: ['Exercise Science', 'Data Analysis', 'Coaching', 'Communication', 'Injury Prevention'],
    roadmap: [
      { title: 'Build Science Base', description: 'Study anatomy, physiology, biomechanics, and nutrition' },
      { title: 'Gain Practical Exposure', description: 'Work with sports teams, gyms, clinics, or academies' },
      { title: 'Learn Testing Tools', description: 'Practice fitness testing, movement analysis, and performance tracking' },
      { title: 'Certifications', description: 'Earn coaching, strength training, or sports nutrition certifications' },
      { title: 'Specialize', description: 'Focus on performance, rehabilitation, analytics, or youth sports' }
    ]
  }
];

// Career service functions
const careerService = {
  // Get all careers
  getAllCareers: () => {
    return careers;
  },

  // Get career by ID
  getCareerById: (id) => {
    return careers.find(career => career.id === id);
  },

  // Get careers by category
  getCareersByCategory: (category) => {
    return careers.filter(career => career.category === category);
  },

  // Get recommendations based on user profile
  getRecommendations: (profile) => {
    const { educationLevel, stream, interests = [], skills = [] } = profile;
    const interestKeywords = {
      technology: ['software', 'data', 'cybersecurity', 'engineering', 'programming', 'ai', 'security', 'technical'],
      healthcare: ['doctor', 'nurse', 'clinical', 'psychologist', 'sports', 'medical', 'patient', 'health'],
      finance: ['finance', 'accountant', 'investment', 'banker', 'business', 'tax', 'financial'],
      creative: ['designer', 'graphic', 'architect', 'content', 'journalist', 'creative', 'design', 'storytelling'],
      management: ['business', 'analyst', 'manager', 'entrepreneur', 'marketing', 'leadership', 'product'],
      research: ['research', 'scientist', 'data', 'environmental', 'academic', 'analysis'],
      education: ['teacher', 'educator', 'academic', 'teaching', 'curriculum'],
      'public-service': ['civil services', 'government', 'policy', 'public', 'lawyer', 'legal'],
      entrepreneurship: ['entrepreneur', 'startup', 'founder', 'business', 'product', 'sales'],
      media: ['journalist', 'content', 'media', 'communication', 'storytelling', 'video'],
    };
    
    // Simple recommendation algorithm
    let recommendedCareers = careers.map(career => {
      let matchScore = 0;
      
      // Interest matching
      const searchableText = [
        career.title,
        career.category,
        career.description,
        ...career.skills,
        ...career.jobRoles,
      ].join(' ').toLowerCase();
      const interestMatches = interests.filter((interest) => {
        const keywords = interestKeywords[interest] || [interest];
        return keywords.some((keyword) => searchableText.includes(keyword.toLowerCase()));
      }).length;
      matchScore += interestMatches * 25;

      // Skill matching
      const skillMatches = skills.filter(skill =>
        career.skills.some(careerSkill => 
          careerSkill.toLowerCase().includes(skill.toLowerCase())
        )
      ).length;
      matchScore += skillMatches * 15;

      // Stream matching
      if (stream && career.category === 'engineering' && 
          (stream.includes('pcm') || stream.includes('btech'))) {
        matchScore += 25;
      }
      if (stream && career.category === 'medical' && 
          (stream.includes('pcb') || stream.includes('bams'))) {
        matchScore += 25;
      }
      if (stream && career.category === 'business' && 
          (stream.includes('commerce') || stream.includes('bba') || stream.includes('bcom'))) {
        matchScore += 25;
      }

      // Cap at 100
      matchScore = Math.min(matchScore, 98);

      // Determine demand based on category
      const demand = ['engineering', 'business'].includes(career.category) ? 'High' : 
                     career.category === 'medical' ? 'Stable' : 'Growing';

      return {
        ...career,
        match: matchScore,
        demand
      };
    });

    // Sort by match score
    recommendedCareers.sort((a, b) => b.match - a.match);

    // Return top 4 recommendations
    return recommendedCareers.slice(0, 4);
  },

  // Get course/certification recommendations based on interests/skills
  getCourseRecommendations: (profile) => {
    const { interests = [], skills = [] } = profile || {};

    const byInterest = {
      technology: [
        { title: 'JavaScript + React (Frontend)', provider: 'FreeCodeCamp / Coursera', level: 'Beginner' },
        { title: 'Node.js + Express (Backend)', provider: 'Udemy / YouTube', level: 'Beginner' },
        { title: 'Data Structures & Algorithms', provider: 'GeeksforGeeks / LeetCode', level: 'Intermediate' },
        { title: 'Git & GitHub', provider: 'GitHub Learning Lab', level: 'Beginner' },
        { title: 'Cloud Fundamentals (AWS/Azure)', provider: 'AWS Skill Builder / Microsoft Learn', level: 'Beginner' },
      ],
      healthcare: [
        { title: 'Human Anatomy & Physiology', provider: 'Coursera', level: 'Beginner' },
        { title: 'First Aid & Basic Life Support', provider: 'Red Cross / NHC', level: 'Beginner' },
        { title: 'Medical Terminology', provider: 'edX', level: 'Beginner' },
        { title: 'Public Health Basics', provider: 'Coursera', level: 'Beginner' },
      ],
      finance: [
        { title: 'Financial Accounting Basics', provider: 'Coursera / edX', level: 'Beginner' },
        { title: 'Excel for Finance', provider: 'Microsoft Learn / Udemy', level: 'Beginner' },
        { title: 'Stock Market & Investing Basics', provider: 'NSE / Coursera', level: 'Beginner' },
        { title: 'SQL for Data Analysis', provider: 'Khan Academy / Coursera', level: 'Beginner' },
      ],
      creative: [
        { title: 'UI/UX Design Foundations', provider: 'Google UX (Coursera)', level: 'Beginner' },
        { title: 'Figma for UI Design', provider: 'Figma Learn / YouTube', level: 'Beginner' },
        { title: 'Graphic Design Basics', provider: 'Canva Design School / Coursera', level: 'Beginner' },
        { title: 'Design Thinking', provider: 'IDEO U / Coursera', level: 'Beginner' },
      ],
      management: [
        { title: 'Business Fundamentals', provider: 'Coursera / edX', level: 'Beginner' },
        { title: 'Product Management Basics', provider: 'Udemy', level: 'Beginner' },
        { title: 'Project Management (Foundations)', provider: 'Google / Coursera', level: 'Beginner' },
        { title: 'Business Communication', provider: 'Coursera', level: 'Beginner' },
      ],
      research: [
        { title: 'Research Methodology', provider: 'Coursera / NPTEL', level: 'Beginner' },
        { title: 'Statistics for Research', provider: 'Khan Academy / Coursera', level: 'Beginner' },
        { title: 'Scientific Writing', provider: 'edX', level: 'Intermediate' },
      ],
      education: [
        { title: 'Teaching & Learning (Foundations)', provider: 'Coursera', level: 'Beginner' },
        { title: 'Instructional Design Basics', provider: 'edX', level: 'Beginner' },
        { title: 'Public Speaking', provider: 'Toastmasters / Coursera', level: 'Beginner' },
      ],
      'public-service': [
        { title: 'Indian Polity (UPSC Basics)', provider: 'NPTEL / YouTube', level: 'Beginner' },
        { title: 'Quantitative Aptitude', provider: 'SSC/Bank prep', level: 'Beginner' },
        { title: 'General Studies Current Affairs', provider: 'News + monthly compilations', level: 'Beginner' },
      ],
      entrepreneurship: [
        { title: 'Startup Fundamentals', provider: 'Y Combinator / Coursera', level: 'Beginner' },
        { title: 'Marketing for Startups', provider: 'HubSpot Academy', level: 'Beginner' },
        { title: 'Basics of Finance for Founders', provider: 'Coursera', level: 'Beginner' },
      ],
      media: [
        { title: 'Digital Content Creation', provider: 'YouTube Creator Academy', level: 'Beginner' },
        { title: 'Basics of Journalism', provider: 'Coursera', level: 'Beginner' },
        { title: 'Video Editing (Premiere/CapCut)', provider: 'YouTube / Udemy', level: 'Beginner' },
        { title: 'Public Relations Fundamentals', provider: 'Coursera', level: 'Beginner' },
      ],
    };

    const bySkill = {
      analytical: [
        { title: 'Excel + Data Analysis', provider: 'Microsoft Learn', level: 'Beginner' },
        { title: 'Statistics Fundamentals', provider: 'Khan Academy', level: 'Beginner' },
      ],
      communication: [
        { title: 'Communication Skills', provider: 'Coursera', level: 'Beginner' },
        { title: 'Interview Preparation', provider: 'LinkedIn Learning', level: 'Beginner' },
      ],
      leadership: [
        { title: 'Leadership Foundations', provider: 'Coursera', level: 'Beginner' },
        { title: 'Team Management', provider: 'edX', level: 'Beginner' },
      ],
      creativity: [
        { title: 'Creative Thinking Techniques', provider: 'Coursera', level: 'Beginner' },
      ],
      technical: [
        { title: 'Computer Basics + Networking', provider: 'Cisco Skills for All', level: 'Beginner' },
      ],
      'problem-solving': [
        { title: 'Problem Solving & Critical Thinking', provider: 'Coursera', level: 'Beginner' },
      ],
      teamwork: [
        { title: 'Collaboration & Teamwork', provider: 'Coursera', level: 'Beginner' },
      ],
      adaptability: [
        { title: 'Learning How to Learn', provider: 'Coursera', level: 'Beginner' },
      ],
    };

    const items = [];
    interests.forEach((i) => (byInterest[i] || []).forEach((c) => items.push({ ...c, tag: i })));
    skills.forEach((s) => (bySkill[s] || []).forEach((c) => items.push({ ...c, tag: s })));

    // de-dupe by title
    const seen = new Set();
    const unique = [];
    for (const c of items) {
      if (seen.has(c.title)) continue;
      seen.add(c.title);
      unique.push(c);
    }

    return unique.slice(0, 10);
  },

  // Search careers
  searchCareers: (query) => {
    const lowercaseQuery = query.toLowerCase();
    return careers.filter(career =>
      career.title.toLowerCase().includes(lowercaseQuery) ||
      career.description.toLowerCase().includes(lowercaseQuery) ||
      career.skills.some(skill => skill.toLowerCase().includes(lowercaseQuery))
    );
  }
};

export default careerService;
