import { ProblemStatement, Announcement, PastWinner, TeamFinderPost, TeamRegistration } from '../types';

export const INITIAL_PROBLEM_STATEMENTS: ProblemStatement[] = [
  {
    id: 'SIH-1542',
    sihCode: 'SIH-1542',
    title: 'AI-Powered Automated Railway Track Crack & Obstacle Detection with Drone Integration',
    organization: 'Ministry of Railways (Indian Railways)',
    ministry: 'Ministry of Railways',
    domain: 'Transportation & Logistics',
    category: 'Hardware',
    complexity: 'Hard',
    description: 'Develop an edge-computed autonomous aerial and rail-mounted robotic vision system that identifies minute cracks, missing fasteners, rail-joint anomalies, and foreign obstructions in real-time, operating in diverse Indian weather conditions.',
    expectedOutput: 'A working hardware prototype with LiDAR/RGB fusion cameras, edge-inference compute module (Jetson/Coral), alerting dashboard with geo-tagged alerts and integration to Indian Railways safety center API.',
    datasetOrReference: 'IRCTC Track Inspection Standard operating guidelines + open rail dataset',
    tags: ['Edge AI', 'Computer Vision', 'Robotics', 'LiDAR', 'Embedded Systems'],
    submittedCount: 42,
    prizeAmount: '₹1,00,000'
  },
  {
    id: 'SIH-1543',
    sihCode: 'SIH-1543',
    title: 'Dynamic Satellite Imagery Analysis for Crop Yield Estimation & Crop Disease Outbreak Forecast',
    organization: 'Indian Space Research Organisation (ISRO)',
    ministry: 'Department of Space',
    domain: 'Agriculture & Rural Development',
    category: 'Software',
    complexity: 'Medium',
    description: 'Build an automated multi-spectral GIS platform utilizing MOSDAC/Bhuvan satellite data to classify crop health, estimate seasonal yield across Indian districts, and forecast pest or blight outbreaks using historical climate models.',
    expectedOutput: 'Interactive Web Dashboard + Farmer-facing multilingual mobile app with automated heatmaps, prescription advisory, and district level yield prediction charts.',
    datasetOrReference: 'Bhuvan ISRO Open Satellite Feeds & ICAR Crop Disease Repository',
    tags: ['Satellite GIS', 'Deep Learning', 'PyTorch', 'Multilingual', 'Climate AI'],
    submittedCount: 78,
    prizeAmount: '₹1,00,000'
  },
  {
    id: 'SIH-1544',
    sihCode: 'SIH-1544',
    title: 'Decentralized Academic Credential Verification & Anti-Fake Degree Detection on India Chain',
    organization: 'All India Council for Technical Education (AICTE)',
    ministry: 'Ministry of Education',
    domain: 'Smart Education',
    category: 'Software',
    complexity: 'Medium',
    description: 'Implement a zero-knowledge verifiable credential system for university degrees and marksheets compliant with DigiLocker and National Academic Depository (NAD), enabling instant employer verification without exposing private student records.',
    expectedOutput: 'Full-stack verifiable blockchain credential issuer portal for universities, student wallet PWA, and instant 1-second QR/cryptographic verification widget for hiring agencies.',
    datasetOrReference: 'NAD API specs & W3C Verifiable Credentials standard',
    tags: ['Blockchain', 'Zero-Knowledge Proofs', 'Smart Contracts', 'DigiLocker', 'TypeScript'],
    submittedCount: 65,
    prizeAmount: '₹1,00,000'
  },
  {
    id: 'SIH-1545',
    sihCode: 'SIH-1545',
    title: 'Smart IoT-Enabled Solar Microgrid Energy Trading & Load Balancing for Remote Villages',
    organization: 'Ministry of Power / REC Limited',
    ministry: 'Ministry of Power',
    domain: 'Clean & Green Technology',
    category: 'Hardware',
    complexity: 'Hard',
    description: 'Design a bi-directional smart energy meter and automated microgrid controller that allows rural households with rooftop solar panels to peer-to-peer trade excess units and automatically balances battery storage to prevent blackout surges.',
    expectedOutput: 'Hardware IoT energy meter unit with ESP32/STM32 + LoRaWAN module, cloud telemetry hub, and automated micro-settlement ledger interface.',
    datasetOrReference: 'National Solar Mission Grid Protocol Standards',
    tags: ['IoT', 'Solar Power', 'P2P Trading', 'LoRaWAN', 'Firmware', 'Green Tech'],
    submittedCount: 31,
    prizeAmount: '₹1,00,000'
  },
  {
    id: 'SIH-1546',
    sihCode: 'SIH-1546',
    title: 'Real-Time Voice-Guided Triage & Multilingual Telemedicine Assistant for Rural PHCs',
    organization: 'Ministry of Health and Family Welfare',
    ministry: 'Ministry of Health and Family Welfare',
    domain: 'MedTech / BioTech / HealthTech',
    category: 'Software',
    complexity: 'Medium',
    description: 'Create an offline-first clinical voice bot for ASHA workers and Primary Health Centers that listens to symptoms in 12 Indic languages, generates structured Ayushman Bharat Digital Mission (ABDM) compatible Electronic Health Records (EHR), and flags emergency triage levels.',
    expectedOutput: 'Mobile PWA with on-device speech-to-text for Indic dialects, offline sync, automated SNOMED-CT clinical coding, and Doctor tele-consultation queue.',
    datasetOrReference: 'ABDM FHIR Specifications & AIIMS Clinical Triage Guidelines',
    tags: ['Voice AI', 'Indic NLP', 'HealthTech', 'ABDM', 'Offline PWA', 'React'],
    submittedCount: 56,
    prizeAmount: '₹1,00,000'
  },
  {
    id: 'SIH-1547',
    sihCode: 'SIH-1547',
    title: 'Autonomous Swarm Robotics for Underground Mine Rescue & Hazardous Gas Mapping',
    organization: 'Ministry of Coal / Coal India Ltd.',
    ministry: 'Ministry of Coal',
    domain: 'Robotics and Drones',
    category: 'Hardware',
    complexity: 'Hard',
    description: 'Develop a compact, explosion-proof multi-rover swarm capable of entering collapsed or toxic underground mines, establishing an ad-hoc mesh communication network, and streaming 3D LiDAR spatial maps with CH4/CO gas concentration zones.',
    expectedOutput: 'Physical autonomous tracked rover chassis with gas sensor arrays (MQ4/MQ7), thermal vision camera, sub-gigahertz mesh transceivers, and Rescue Commander live 3D tactical HUD.',
    datasetOrReference: 'DGMS Mine Safety Regulations standard 2024',
    tags: ['Robotics', 'ROS2', 'Mesh Networking', 'Thermal Imaging', 'Sensor Fusion'],
    submittedCount: 24,
    prizeAmount: '₹1,00,000'
  },
  {
    id: 'SIH-1548',
    sihCode: 'SIH-1548',
    title: 'Predictive Flood Inundation & Automated Evacuation Route Optimizer using Radar Telemetry',
    organization: 'National Disaster Management Authority (NDMA)',
    ministry: 'Ministry of Home Affairs',
    domain: 'Disaster Management',
    category: 'Software',
    complexity: 'Hard',
    description: 'Build a high-precision hydraulic modeling platform that combines Central Water Commission river sensor feeds, synthetic aperture radar (SAR), and terrain elevation data to forecast flood levels 6 hours in advance and generate dynamic, congestion-aware evacuation corridors.',
    expectedOutput: 'Cloud GIS incident dashboard for District Collectors and civilian SMS/WhatsApp early-warning broadcast triggers with live offline emergency route maps.',
    datasetOrReference: 'CWC River Gauge historical telemetry & OpenStreetMap India',
    tags: ['Disaster AI', 'Hydrology Models', 'Real-time Routing', 'GIS', 'SMS Gateway'],
    submittedCount: 49,
    prizeAmount: '₹1,00,000'
  },
  {
    id: 'SIH-1549',
    sihCode: 'SIH-1549',
    title: 'AI Threat Intelligence & Dark Web Brand Protection System for Indian Financial Sector',
    organization: 'Indian Cyber Crime Coordination Centre (I4C)',
    ministry: 'Ministry of Home Affairs',
    domain: 'Cyber Security',
    category: 'Software',
    complexity: 'Medium',
    description: 'Develop an automated OSINT scraping and dark web monitoring engine that detects fake phishing banking domains, rogue APK clones targeting UPI users, and compromised credential dumps in real-time, outputting standard STIX/TAXII threat feeds.',
    expectedOutput: 'Analyst workbench with threat correlation graph, automated takedown request generator for CERT-In, and proactive banking API alerts.',
    datasetOrReference: 'CERT-In Threat Bulletins & OpenPhish feeds',
    tags: ['Cybersecurity', 'OSINT', 'Threat Intel', 'Graph DB', 'Python', 'FastAPI'],
    submittedCount: 68,
    prizeAmount: '₹1,00,000'
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'SIH 2026 Problem Statements Released — Submission Window Now Open!',
    category: 'Important',
    date: 'August 18, 2026',
    content: 'The Ministry of Education’s Innovation Cell and AICTE have officially released 250+ problem statements across 18 sectors. College Internal Hackathons must be conducted before the deadline to nominate top 30 teams (including mandatory junior and female representation).',
    isPinned: true,
    actionLabel: 'View Problem Statements',
    actionLink: '/dashboard'
  },
  {
    id: 'ann-2',
    title: 'Mandatory Rule Reminder: 6 Members & At Least 1 Female Student per Team',
    category: 'Evaluation',
    date: 'August 15, 2026',
    content: 'Teams are reminded that as per official SIH guidelines, every participating team must comprise exactly 6 students with at least one female team member. Nominations failing this criterion will be automatically rejected during AICTE scrutiny.',
    isPinned: true,
    actionLabel: 'Check Team Guidelines',
    actionLink: '/register'
  },
  {
    id: 'ann-3',
    title: 'Official 5-Slide Idea Presentation Template (PPT) Available for Download',
    category: 'Schedule',
    date: 'August 12, 2026',
    content: 'Please ensure all submitted ideas strictly follow the official 5-slide format: 1. Cover & Team Details, 2. Problem Statement Analysis, 3. Proposed Solution Architecture, 4. Innovation & Feasibility, 5. Technology Stack & Roadmap.',
    isPinned: false,
    actionLabel: 'Download PPT Template',
    actionLink: '#download-ppt'
  },
  {
    id: 'ann-4',
    title: 'Masterclass Webinar: How to Build Winning PoCs for 36-Hour Hackathons',
    category: 'Webinar',
    date: 'August 10, 2026',
    content: 'Join top mentors from ISRO, DRDO, and previous SIH winners for a 2-hour deep dive on rapid prototyping, hardware component selection, and jury presentation strategies.',
    isPinned: false
  }
];

export const PAST_WINNERS: PastWinner[] = [
  {
    id: 'w-1',
    year: 'SIH 2025',
    teamName: 'NeuralTracks',
    college: 'Indian Institute of Technology, Madras',
    problemStatement: 'Automated Railway Track Ultrasonic Flaw Detection Robot',
    ministry: 'Ministry of Railways',
    category: 'Hardware',
    prize: '₹1,00,000 (1st Place)',
    solutionOverview: 'Engineered an autonomous high-speed inspection crawler utilizing high-frequency ultrasonic transducers and an on-board edge accelerator to detect sub-surface rail fractures with 98.4% accuracy.',
    impactMetrics: 'Piloted across 120 km of Southern Railway lines, reducing manual inspection time by 75%.',
    keyTech: ['ROS2', 'Ultrasonic Sensors', 'Jetson Orin Nano', 'Custom PCB', 'Django']
  },
  {
    id: 'w-2',
    year: 'SIH 2025',
    teamName: 'AgroDrishti',
    college: 'College of Engineering, Pune (COEP)',
    problemStatement: 'Hyperlocal Pest Infestation Early Warning & Drone Spray Planner',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    category: 'Software',
    prize: '₹1,00,000 (1st Place)',
    solutionOverview: 'Built a transformer-based spatial vision pipeline processing drone imagery to identify early fall armyworm infestation in maize crops, generating automated geo-coordinates for targeted micro-spraying.',
    impactMetrics: 'Demonstrated 40% pesticide cost savings across 18 farmer cooperatives in Maharashtra.',
    keyTech: ['PyTorch Vision', 'YOLOv10', 'FastAPI', 'React Native', 'PostGIS']
  },
  {
    id: 'w-3',
    year: 'SIH 2024',
    teamName: 'CyberRakshak',
    college: 'Vellore Institute of Technology, Vellore',
    problemStatement: 'Real-time Dark Web Threat Hunting & UPI Mule Account Detection',
    ministry: 'Indian Cyber Crime Coordination Centre (I4C)',
    category: 'Software',
    prize: '₹1,00,000 (1st Place)',
    solutionOverview: 'Created a graph neural network engine that traces cyclic transaction clusters in UPI payment graphs to pinpoint synthetic identity mule rings before funds are siphoned.',
    impactMetrics: 'Integrated into national cybercrime portal testing sandbox; identified 1,400+ suspicious nodes.',
    keyTech: ['Neo4j', 'Graph Neural Networks', 'Go', 'Docker', 'Next.js']
  },
  {
    id: 'w-4',
    year: 'SIH 2024',
    teamName: 'PranaVayu',
    college: 'Delhi Technological University (DTU)',
    problemStatement: 'Low-Cost Portable Multi-Gas Air Quality & Stubble Burn Plume Tracker',
    ministry: 'Ministry of Environment, Forest and Climate Change',
    category: 'Hardware',
    prize: '₹1,00,000 (1st Place)',
    solutionOverview: 'Developed an ultra-low power LoRaWAN mesh device costing under ₹2,500 that measures PM2.5, PM10, NOx, and CO2, streaming to open public health maps.',
    impactMetrics: 'Deployed in 50 Panchayats across Punjab and Haryana for seasonal air index tracking.',
    keyTech: ['ESP32', 'LoRaWAN', 'MQ Gas Sensors', 'TimescaleDB', 'Grafana']
  }
];

export const INITIAL_TEAM_FINDER_POSTS: TeamFinderPost[] = [
  {
    id: 'post-1',
    authorName: 'Aarav Sharma',
    authorEmail: 'aarav.sharma@coep.ac.in',
    college: 'College of Engineering Pune (COEP)',
    state: 'Maharashtra',
    role: 'AI / ML Engineer',
    gender: 'Male',
    skills: ['PyTorch', 'Computer Vision', 'YOLOv10', 'FastAPI', 'OpenCV'],
    lookingFor: 'Looking to join a Software or Hardware team working on ISRO / Agriculture or Railway problem statements. Strong experience in building working edge AI PoCs.',
    bio: '3rd Year Computer Engineering student. Built 2 production ML apps and 1 hackathon finalist project.',
    contactTelegramOrPhone: '@aarav_ml (Telegram) / +91 98231 44512',
    postType: 'Student Looking for Team',
    targetDomain: 'Agriculture & Space Tech',
    createdAt: '2 hours ago'
  },
  {
    id: 'post-2',
    authorName: 'Pooja Iyer (Team Lead)',
    authorEmail: 'pooja.iyer@vit.ac.in',
    college: 'Vellore Institute of Technology (VIT)',
    state: 'Tamil Nadu',
    role: 'Team Leader',
    gender: 'Female',
    skills: ['Full Stack', 'React', 'Node.js', 'System Architecture'],
    lookingFor: 'Need 1 Female Embedded / Hardware developer with ESP32/PCB experience or 1 Cyber Security researcher to complete our 6-member team for SIH-1545 (Smart Solar Microgrid).',
    bio: 'Our team has 5 members (Frontend, Backend, ML, UI/UX, Cloud) with working mockups already prepared. Just need our 6th teammate to finalize registration!',
    contactTelegramOrPhone: '@pooja_vit or pooja.iyer@vit.ac.in',
    postType: 'Team Looking for Members',
    currentTeamName: 'SolarSync Innovators',
    targetDomain: 'Clean & Green Technology',
    createdAt: '5 hours ago'
  },
  {
    id: 'post-3',
    authorName: 'Divya Nair',
    authorEmail: 'divya.nair@bmsce.ac.in',
    college: 'BMS College of Engineering, Bengaluru',
    state: 'Karnataka',
    role: 'Embedded / IoT Engineer',
    gender: 'Female',
    skills: ['STM32', 'ESP32', 'FreeRTOS', 'KiCAD', 'C/C++', 'Sensors'],
    lookingFor: 'Seeking an enthusiastic Hardware or Drone team for Ministry of Coal or Ministry of Railways problem statements. Proficient in PCB design and sensor interfacing.',
    bio: 'Electronics & Communication 3rd year. Lead engineer at College Robotics Club. Have physical lab access.',
    contactTelegramOrPhone: 'divya.nair@bmsce.ac.in',
    postType: 'Student Looking for Team',
    targetDomain: 'Robotics & Hardware',
    createdAt: '1 day ago'
  },
  {
    id: 'post-4',
    authorName: 'Rohan Deshmukh (Team Quantum)',
    authorEmail: 'rohan.d@iitb.ac.in',
    college: 'IIT Bombay',
    state: 'Maharashtra',
    role: 'Backend Architect',
    gender: 'Male',
    skills: ['Rust', 'Golang', 'PostgreSQL', 'Docker', 'Kubernetes'],
    lookingFor: 'Need 1 UI/UX Designer & 1 Female teammate (SIH diversity criteria) proficient in Figma and Tailwind CSS for Blockchain Academic Credential verification (SIH-1544).',
    bio: 'We have 4 core developers with backend and smart contract architecture ready.',
    contactTelegramOrPhone: '@rohan_quantum on Telegram',
    postType: 'Team Looking for Members',
    currentTeamName: 'Team QuantumChain',
    targetDomain: 'Smart Education & Web3',
    createdAt: '1 day ago'
  }
];

export const INITIAL_SAMPLE_REGISTRATIONS: TeamRegistration[] = [
  {
    id: 'reg-101',
    teamId: 'SIH2026-SW-4891',
    teamName: 'SatyaKavach',
    collegeName: 'National Institute of Technology, Karnataka (NITK Surathkal)',
    collegeAicteCode: '1-42981044',
    state: 'Karnataka',
    category: 'Software',
    problemStatementId: 'SIH-1544',
    problemStatementTitle: 'Decentralized Academic Credential Verification & Anti-Fake Degree Detection on India Chain',
    ministry: 'Ministry of Education',
    submissionDate: '2026-08-18',
    status: 'Shortlisted for Grand Finale',
    score: 94,
    reviewerFeedback: 'Outstanding architecture utilizing zero-knowledge proofs with DigiLocker compatibility. Live prototype demonstrated in internal scrutiny.',
    assignedNodalCenter: 'Nodal Center 14: IIT Hyderabad (Grand Finale Hall A)',
    ideaTitle: 'VeriTrust: Self-Sovereign Academic Credentials on Polygon PoS with Zero-Knowledge Verifier',
    ideaSummary: 'A turnkey platform for Indian state universities to issue tamper-proof verifiable JSON-LD degrees that can be verified in 300ms by HR recruiters without database query bottlenecks.',
    techStack: 'React 19, TypeScript, Solidity, Ethers.js, Express, IPFS/Pinata, Tailwind CSS',
    members: [
      {
        id: 'm-1',
        name: 'Sneha Kulkarni',
        email: 'sneha.k@nitk.edu.in',
        phone: '+91 94812 33490',
        gender: 'Female',
        collegeRoll: '22CS104',
        role: 'Team Leader',
        academicYear: '3rd Year',
        githubUrl: 'https://github.com/sneha-kulkarni',
        linkedinUrl: 'https://linkedin.com/in/sneha-k'
      },
      {
        id: 'm-2',
        name: 'Arjun Menon',
        email: 'arjun.m@nitk.edu.in',
        phone: '+91 94812 33491',
        gender: 'Male',
        collegeRoll: '22CS108',
        role: 'Backend Architect',
        academicYear: '3rd Year'
      },
      {
        id: 'm-3',
        name: 'Priyanka Rao',
        email: 'priyanka.r@nitk.edu.in',
        phone: '+91 94812 33492',
        gender: 'Female',
        collegeRoll: '22CS115',
        role: 'UI / UX Designer',
        academicYear: '3rd Year'
      },
      {
        id: 'm-4',
        name: 'Tanmay Bhat',
        email: 'tanmay.b@nitk.edu.in',
        phone: '+91 94812 33493',
        gender: 'Male',
        collegeRoll: '22CS120',
        role: 'Full Stack Developer',
        academicYear: '3rd Year'
      },
      {
        id: 'm-5',
        name: 'Karthik Hegde',
        email: 'karthik.h@nitk.edu.in',
        phone: '+91 94812 33494',
        gender: 'Male',
        collegeRoll: '22CS129',
        role: 'Mobile App Developer',
        academicYear: '3rd Year'
      },
      {
        id: 'm-6',
        name: 'Ananya Prabhu',
        email: 'ananya.p@nitk.edu.in',
        phone: '+91 94812 33495',
        gender: 'Female',
        collegeRoll: '22CS134',
        role: 'AI / ML Engineer',
        academicYear: '3rd Year'
      }
    ],
    mentors: [
      {
        name: 'Dr. Radhakrishna Bhat',
        email: 'rbhat@nitk.edu.in',
        phone: '+91 98450 11234',
        designation: 'Professor & Head, Dept of CSE',
        type: 'Faculty / Academic',
        organization: 'NITK Surathkal'
      },
      {
        name: 'Vikram Joshi',
        email: 'vikram.j@techcorp.in',
        phone: '+91 98765 43210',
        designation: 'Principal Blockchain Architect',
        type: 'Industry Expert',
        organization: 'Infosys Labs'
      }
    ]
  },
  {
    id: 'reg-102',
    teamId: 'SIH2026-HW-8120',
    teamName: 'RailRakshak',
    collegeName: 'Delhi Technological University (DTU)',
    collegeAicteCode: '1-8401923',
    state: 'Delhi',
    category: 'Hardware',
    problemStatementId: 'SIH-1542',
    problemStatementTitle: 'AI-Powered Automated Railway Track Crack & Obstacle Detection with Drone Integration',
    ministry: 'Ministry of Railways',
    submissionDate: '2026-08-17',
    status: 'Under Evaluation',
    score: 88,
    reviewerFeedback: 'Solid sensor payload and real-time telemetry circuit. Needs clearer cost estimation for scaled manufacturing.',
    ideaTitle: 'RailVision 360: Dual-Spectrum High Speed Track Surveillance Drone with Edge Inference',
    ideaSummary: 'A quadcopter paired with a rail-clamping crawler unit that conducts synchronized optical and thermal scans at 40 km/h, transmitting defect coordinates via 4G/NavIC telemetry.',
    techStack: 'Nvidia Jetson Orin Nano, PX4 Autopilot, ROS2, OpenCV, PyTorch, LoRa Telemetry, React Dashboard',
    hardwareComponents: 'Nvidia Jetson Orin Nano (8GB), FLIR Lepton 3.5 Thermal Core, Sony IMX477 12MP Camera, Holybro Pixhawk 6C, EByte E22 LoRa Transceiver',
    members: [
      {
        id: 'm-10',
        name: 'Vikramaditya Singh',
        email: 'vikram.s@dtu.ac.in',
        phone: '+91 99100 44812',
        gender: 'Male',
        collegeRoll: '2K22/ME/190',
        role: 'Team Leader',
        academicYear: '4th Year'
      },
      {
        id: 'm-11',
        name: 'Meera Chawla',
        email: 'meera.c@dtu.ac.in',
        phone: '+91 99100 44813',
        gender: 'Female',
        collegeRoll: '2K22/EC/110',
        role: 'Embedded / IoT Engineer',
        academicYear: '4th Year'
      },
      {
        id: 'm-12',
        name: 'Rajat Verma',
        email: 'rajat.v@dtu.ac.in',
        phone: '+91 99100 44814',
        gender: 'Male',
        collegeRoll: '2K22/CO/221',
        role: 'AI / ML Engineer',
        academicYear: '3rd Year'
      },
      {
        id: 'm-13',
        name: 'Simran Sethi',
        email: 'simran.s@dtu.ac.in',
        phone: '+91 99100 44815',
        gender: 'Female',
        collegeRoll: '2K22/CO/245',
        role: 'Full Stack Developer',
        academicYear: '3rd Year'
      },
      {
        id: 'm-14',
        name: 'Aditya Gupta',
        email: 'aditya.g@dtu.ac.in',
        phone: '+91 99100 44816',
        gender: 'Male',
        collegeRoll: '2K22/ME/045',
        role: 'Hardware Specialist',
        academicYear: '4th Year'
      },
      {
        id: 'm-15',
        name: 'Devashish Roy',
        email: 'devashish.r@dtu.ac.in',
        phone: '+91 99100 44817',
        gender: 'Male',
        collegeRoll: '2K22/IT/090',
        role: 'Backend Architect',
        academicYear: '3rd Year'
      }
    ],
    mentors: [
      {
        name: 'Prof. Rajesh Kumar',
        email: 'rkumar@dtu.ac.in',
        phone: '+91 98112 00987',
        designation: 'Associate Professor, Mechanical & Mechatronics',
        type: 'Faculty / Academic',
        organization: 'Delhi Technological University'
      }
    ]
  }
];
