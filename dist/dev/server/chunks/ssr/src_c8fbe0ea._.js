module.exports = [
"[project]/src/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateMatchScore",
    ()=>calculateMatchScore,
    "formatPostedDays",
    ()=>formatPostedDays,
    "getDigestKey",
    ()=>getDigestKey,
    "getMatchScoreColor",
    ()=>getMatchScoreColor,
    "getMatchScoreLabel",
    ()=>getMatchScoreLabel,
    "getPreferences",
    ()=>getPreferences,
    "getSavedJobs",
    ()=>getSavedJobs,
    "getTodayKey",
    ()=>getTodayKey,
    "isJobSaved",
    ()=>isJobSaved,
    "removeSavedJob",
    ()=>removeSavedJob,
    "saveJob",
    ()=>saveJob,
    "savePreferences",
    ()=>savePreferences
]);
const PREFERENCES_KEY = 'jobTrackerPreferences';
const SAVED_JOBS_KEY = 'jobTrackerSavedJobs';
function getPreferences() {
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
    const stored = undefined;
}
function savePreferences(preferences) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
function getSavedJobs() {
    if ("TURBOPACK compile-time truthy", 1) return [];
    //TURBOPACK unreachable
    ;
    const stored = undefined;
}
function saveJob(jobId) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
    const saved = undefined;
}
function removeSavedJob(jobId) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
    const saved = undefined;
}
function isJobSaved(jobId) {
    if ("TURBOPACK compile-time truthy", 1) return false;
    //TURBOPACK unreachable
    ;
}
function calculateMatchScore(job, preferences) {
    if (!preferences) return 0;
    let score = 0;
    const roleKeywords = preferences.roleKeywords.toLowerCase().split(',').map((k)=>k.trim()).filter(Boolean);
    const userSkills = preferences.skills.toLowerCase().split(',').map((s)=>s.trim()).filter(Boolean);
    // +25 if any roleKeyword appears in job.title
    if (roleKeywords.length > 0) {
        const titleLower = job.title.toLowerCase();
        if (roleKeywords.some((kw)=>titleLower.includes(kw))) {
            score += 25;
        }
    }
    // +15 if any roleKeyword appears in job.description
    if (roleKeywords.length > 0) {
        const descLower = job.description.toLowerCase();
        if (roleKeywords.some((kw)=>descLower.includes(kw))) {
            score += 15;
        }
    }
    // +15 if job.location matches preferredLocations
    if (preferences.preferredLocations.length > 0) {
        if (preferences.preferredLocations.includes(job.location)) {
            score += 15;
        }
    }
    // +10 if job.mode matches preferredMode
    if (preferences.preferredMode.length > 0) {
        if (preferences.preferredMode.includes(job.mode)) {
            score += 10;
        }
    }
    // +10 if job.experience matches experienceLevel
    if (preferences.experienceLevel && job.experience === preferences.experienceLevel) {
        score += 10;
    }
    // +15 if overlap between job.skills and user.skills
    if (userSkills.length > 0) {
        const jobSkillsLower = job.skills.map((s)=>s.toLowerCase());
        const hasOverlap = userSkills.some((skill)=>jobSkillsLower.some((js)=>js.includes(skill) || skill.includes(js)));
        if (hasOverlap) {
            score += 15;
        }
    }
    // +5 if postedDaysAgo <= 2
    if (job.postedDaysAgo <= 2) {
        score += 5;
    }
    // +5 if source is LinkedIn
    if (job.source === 'LinkedIn') {
        score += 5;
    }
    // Cap at 100
    return Math.min(score, 100);
}
function getMatchScoreColor(score) {
    if (score >= 80) return 'bg-[#4A7C59] text-white';
    if (score >= 60) return 'bg-[#B8860B] text-white';
    if (score >= 40) return 'bg-[#6B6B6B] text-white';
    return 'bg-[#E0DED9] text-[#6B6B6B]';
}
function getMatchScoreLabel(score) {
    if (score >= 80) return 'Excellent Match';
    if (score >= 60) return 'Good Match';
    if (score >= 40) return 'Fair Match';
    return 'Low Match';
}
function formatPostedDays(days) {
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
}
function getTodayKey() {
    return new Date().toISOString().split('T')[0];
}
function getDigestKey() {
    return `jobTrackerDigest_${getTodayKey()}`;
}
}),
"[project]/src/lib/jobsData.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "experiences",
    ()=>experiences,
    "jobsData",
    ()=>jobsData,
    "locations",
    ()=>locations,
    "modes",
    ()=>modes,
    "sources",
    ()=>sources
]);
const jobsData = [
    {
        id: '1',
        title: 'SDE Intern',
        company: 'Infosys',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: 'Fresher',
        skills: [
            'Java',
            'Python',
            'Data Structures',
            'Algorithms'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 2,
        salaryRange: '₹25k–₹35k/month Internship',
        applyUrl: 'https://careers.infosys.com/jobs/sde-intern-001',
        description: 'Join our engineering team to build scalable enterprise solutions. You will work on real projects using Java and Python. Mentorship from senior engineers provided. Great opportunity for fresh graduates to kickstart their career.'
    },
    {
        id: '2',
        title: 'Graduate Engineer Trainee',
        company: 'TCS',
        location: 'Hyderabad',
        mode: 'Onsite',
        experience: 'Fresher',
        skills: [
            'C++',
            'SQL',
            'Linux',
            'Git'
        ],
        source: 'Naukri',
        postedDaysAgo: 5,
        salaryRange: '3–5 LPA',
        applyUrl: 'https://www.tcs.com/careers/get-trainee-002',
        description: 'Comprehensive training program for fresh engineering graduates. Learn enterprise software development, database management, and cloud technologies. Rotational assignments across different projects.'
    },
    {
        id: '3',
        title: 'Junior Backend Developer',
        company: 'Wipro',
        location: 'Pune',
        mode: 'Hybrid',
        experience: '0-1',
        skills: [
            'Node.js',
            'Express',
            'MongoDB',
            'REST APIs'
        ],
        source: 'Indeed',
        postedDaysAgo: 1,
        salaryRange: '4–6 LPA',
        applyUrl: 'https://careers.wipro.com/jobs/backend-dev-003',
        description: 'Develop and maintain backend services for our clients. Work with Node.js and MongoDB to build RESTful APIs. Collaborate with frontend teams and participate in code reviews.'
    },
    {
        id: '4',
        title: 'Frontend Intern',
        company: 'Accenture',
        location: 'Mumbai',
        mode: 'Remote',
        experience: 'Fresher',
        skills: [
            'React',
            'JavaScript',
            'HTML',
            'CSS'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 3,
        salaryRange: '₹20k–₹30k/month Internship',
        applyUrl: 'https://www.accenture.com/in-en/careers/frontend-intern-004',
        description: 'Build responsive user interfaces using React. Work with design teams to implement pixel-perfect UI components. Learn modern frontend development practices and tools.'
    },
    {
        id: '5',
        title: 'QA Intern',
        company: 'Capgemini',
        location: 'Chennai',
        mode: 'Hybrid',
        experience: 'Fresher',
        skills: [
            'Selenium',
            'Java',
            'TestNG',
            'Manual Testing'
        ],
        source: 'Naukri',
        postedDaysAgo: 7,
        salaryRange: '₹18k–₹25k/month Internship',
        applyUrl: 'https://www.capgemini.com/in-en/careers/qa-intern-005',
        description: 'Learn automated and manual testing methodologies. Write test cases and execute test suites. Work with Selenium and Java for automation testing. Report and track bugs using JIRA.'
    },
    {
        id: '6',
        title: 'Data Analyst Intern',
        company: 'Cognizant',
        location: 'Kolkata',
        mode: 'Onsite',
        experience: 'Fresher',
        skills: [
            'Python',
            'SQL',
            'Excel',
            'Power BI'
        ],
        source: 'Indeed',
        postedDaysAgo: 4,
        salaryRange: '₹22k–₹28k/month Internship',
        applyUrl: 'https://careers.cognizant.com/jobs/data-analyst-006',
        description: 'Analyze business data and create insightful reports. Use Python and SQL for data extraction and transformation. Build dashboards using Power BI. Support data-driven decision making.'
    },
    {
        id: '7',
        title: 'Java Developer (0-1)',
        company: 'IBM',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: '0-1',
        skills: [
            'Java',
            'Spring Boot',
            'Microservices',
            'MySQL'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 0,
        salaryRange: '5–8 LPA',
        applyUrl: 'https://www.ibm.com/careers/java-dev-007',
        description: 'Develop enterprise Java applications using Spring Boot. Work on microservices architecture and REST APIs. Database design and optimization with MySQL. Agile development environment.'
    },
    {
        id: '8',
        title: 'Python Developer (Fresher)',
        company: 'Oracle',
        location: 'Hyderabad',
        mode: 'Remote',
        experience: 'Fresher',
        skills: [
            'Python',
            'Django',
            'PostgreSQL',
            'Docker'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 6,
        salaryRange: '4–7 LPA',
        applyUrl: 'https://www.oracle.com/careers/python-dev-008',
        description: 'Build web applications using Django framework. Work with PostgreSQL databases and Docker containers. Learn cloud deployment and CI/CD pipelines. Collaborative team environment.'
    },
    {
        id: '9',
        title: 'React Developer (1-3)',
        company: 'SAP',
        location: 'Pune',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'React',
            'TypeScript',
            'Redux',
            'Webpack'
        ],
        source: 'Naukri',
        postedDaysAgo: 2,
        salaryRange: '8–12 LPA',
        applyUrl: 'https://www.sap.com/india/careers/react-dev-009',
        description: 'Develop complex frontend applications using React and TypeScript. State management with Redux. Optimize application performance and bundle size. Work with modern build tools.'
    },
    {
        id: '10',
        title: 'DevOps Intern',
        company: 'Dell',
        location: 'Bangalore',
        mode: 'Onsite',
        experience: 'Fresher',
        skills: [
            'AWS',
            'Docker',
            'Kubernetes',
            'Jenkins'
        ],
        source: 'Indeed',
        postedDaysAgo: 8,
        salaryRange: '₹25k–₹35k/month Internship',
        applyUrl: 'https://jobs.dell.com/devops-intern-010',
        description: 'Learn cloud infrastructure management with AWS. Containerization using Docker and Kubernetes. CI/CD pipeline setup with Jenkins. Infrastructure as Code practices.'
    },
    {
        id: '11',
        title: 'Software Development Engineer I',
        company: 'Amazon',
        location: 'Hyderabad',
        mode: 'Onsite',
        experience: '0-1',
        skills: [
            'Java',
            'AWS',
            'System Design',
            'Algorithms'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 1,
        salaryRange: '12–18 LPA',
        applyUrl: 'https://www.amazon.jobs/sde1-011',
        description: 'Build scalable systems that serve millions of customers. Work on distributed systems and microservices. Strong focus on coding standards and system design. Fast-paced environment.'
    },
    {
        id: '12',
        title: 'Frontend Developer',
        company: 'Flipkart',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'React',
            'Next.js',
            'JavaScript',
            'CSS'
        ],
        source: 'Naukri',
        postedDaysAgo: 3,
        salaryRange: '10–16 LPA',
        applyUrl: 'https://www.flipkartcareers.com/frontend-dev-012',
        description: 'Build high-performance e-commerce interfaces. Work with millions of users and optimize for performance. Modern React stack with Next.js. Cross-functional collaboration.'
    },
    {
        id: '13',
        title: 'Backend Engineer',
        company: 'Swiggy',
        location: 'Bangalore',
        mode: 'Onsite',
        experience: '1-3',
        skills: [
            'Go',
            'Redis',
            'Kafka',
            'PostgreSQL'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 0,
        salaryRange: '12–20 LPA',
        applyUrl: 'https://careers.swiggy.com/backend-eng-013',
        description: 'Build real-time systems for food delivery platform. Work with high-throughput distributed systems. Go programming and message queues. Scale systems for millions of orders.'
    },
    {
        id: '14',
        title: 'Software Engineer - Payments',
        company: 'Razorpay',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'Node.js',
            'React',
            'PostgreSQL',
            'Redis'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 4,
        salaryRange: '15–25 LPA',
        applyUrl: 'https://razorpay.com/careers/se-payments-014',
        description: 'Build payment processing systems for businesses. Work on financial technology products. Full-stack development with focus on security. Handle sensitive financial data.'
    },
    {
        id: '15',
        title: 'Android Developer Intern',
        company: 'PhonePe',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: 'Fresher',
        skills: [
            'Kotlin',
            'Android',
            'Firebase',
            'REST APIs'
        ],
        source: 'Naukri',
        postedDaysAgo: 5,
        salaryRange: '₹30k–₹45k/month Internship',
        applyUrl: 'https://www.phonepe.com/careers/android-intern-015',
        description: 'Develop Android applications for digital payments. Learn mobile app architecture and best practices. Work with Kotlin and modern Android development tools.'
    },
    {
        id: '16',
        title: 'iOS Developer',
        company: 'Paytm',
        location: 'Noida',
        mode: 'Onsite',
        experience: '1-3',
        skills: [
            'Swift',
            'iOS',
            'Core Data',
            'UIKit'
        ],
        source: 'Indeed',
        postedDaysAgo: 6,
        salaryRange: '10–18 LPA',
        applyUrl: 'https://paytm.com/careers/ios-dev-016',
        description: 'Build iOS applications for fintech platform. Work with millions of active users. Swift programming and iOS frameworks. Focus on app performance and user experience.'
    },
    {
        id: '17',
        title: 'Full Stack Developer',
        company: 'Zoho',
        location: 'Chennai',
        mode: 'Onsite',
        experience: '0-1',
        skills: [
            'Java',
            'JavaScript',
            'MySQL',
            'React'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 2,
        salaryRange: '6–10 LPA',
        applyUrl: 'https://www.zoho.com/careers/fullstack-dev-017',
        description: 'Work on SaaS products used by millions globally. Full-stack development with Java backend. Build features end-to-end. Product-focused development culture.'
    },
    {
        id: '18',
        title: 'Product Engineer',
        company: 'Freshworks',
        location: 'Chennai',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'Ruby',
            'Rails',
            'React',
            'AWS'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 3,
        salaryRange: '12–20 LPA',
        applyUrl: 'https://www.freshworks.com/careers/product-eng-018',
        description: 'Build customer engagement software products. Ruby on Rails backend with React frontend. Work closely with product managers. Customer-centric development approach.'
    },
    {
        id: '19',
        title: 'Software Engineer',
        company: 'Juspay',
        location: 'Bangalore',
        mode: 'Onsite',
        experience: '0-1',
        skills: [
            'Haskell',
            'PureScript',
            'Functional Programming',
            'Nix'
        ],
        source: 'Naukri',
        postedDaysAgo: 7,
        salaryRange: '10–18 LPA',
        applyUrl: 'https://www.juspay.in/careers/swe-019',
        description: 'Build payment infrastructure using functional programming. Haskell and PureScript development. Work on high-reliability systems. Unique opportunity to learn FP.'
    },
    {
        id: '20',
        title: 'Mobile Engineer',
        company: 'CRED',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'React Native',
            'TypeScript',
            'Redux',
            'GraphQL'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 1,
        salaryRange: '15–28 LPA',
        applyUrl: 'https://cred.club/careers/mobile-eng-020',
        description: 'Build premium fintech mobile applications. React Native for cross-platform development. Focus on UI/UX excellence. Work with talented engineering team.'
    },
    {
        id: '21',
        title: 'Data Engineer Intern',
        company: 'TechNova Solutions',
        location: 'Pune',
        mode: 'Remote',
        experience: 'Fresher',
        skills: [
            'Python',
            'Apache Spark',
            'Hadoop',
            'SQL'
        ],
        source: 'Indeed',
        postedDaysAgo: 4,
        salaryRange: '₹20k–₹30k/month Internship',
        applyUrl: 'https://technova.io/careers/data-eng-intern-021',
        description: 'Build data pipelines for analytics platform. Learn big data technologies like Spark and Hadoop. Process large-scale datasets. Work with data scientists and analysts.'
    },
    {
        id: '22',
        title: 'ML Engineer (Fresher)',
        company: 'DataMind AI',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: 'Fresher',
        skills: [
            'Python',
            'TensorFlow',
            'PyTorch',
            'NLP'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 2,
        salaryRange: '6–10 LPA',
        applyUrl: 'https://datamind.ai/careers/ml-eng-022',
        description: 'Build machine learning models for NLP applications. Work with TensorFlow and PyTorch. Learn MLOps practices. Research-oriented environment.'
    },
    {
        id: '23',
        title: 'Cloud Engineer',
        company: 'CloudFirst Technologies',
        location: 'Hyderabad',
        mode: 'Remote',
        experience: '0-1',
        skills: [
            'AWS',
            'Terraform',
            'Python',
            'Linux'
        ],
        source: 'Naukri',
        postedDaysAgo: 5,
        salaryRange: '5–9 LPA',
        applyUrl: 'https://cloudfirst.tech/careers/cloud-eng-023',
        description: 'Manage cloud infrastructure on AWS. Infrastructure as Code with Terraform. Automation using Python. 24/7 on-call rotation for production support.'
    },
    {
        id: '24',
        title: 'Security Analyst Intern',
        company: 'SecureNet Labs',
        location: 'Mumbai',
        mode: 'Onsite',
        experience: 'Fresher',
        skills: [
            'Penetration Testing',
            'Python',
            'Kali Linux',
            'OWASP'
        ],
        source: 'Indeed',
        postedDaysAgo: 8,
        salaryRange: '₹18k–₹28k/month Internship',
        applyUrl: 'https://securenet.io/careers/security-intern-024',
        description: 'Learn cybersecurity and penetration testing. Identify vulnerabilities in applications. Work with security tools and frameworks. Ethical hacking practices.'
    },
    {
        id: '25',
        title: 'Blockchain Developer',
        company: 'ChainTech Innovations',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: '0-1',
        skills: [
            'Solidity',
            'Ethereum',
            'Web3.js',
            'Node.js'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 3,
        salaryRange: '8–15 LPA',
        applyUrl: 'https://chaintech.io/careers/blockchain-dev-025',
        description: 'Develop smart contracts on Ethereum blockchain. Build decentralized applications. Work with Web3 technologies. Cutting-edge technology stack.'
    },
    {
        id: '26',
        title: 'UI/UX Developer',
        company: 'DesignCraft Studios',
        location: 'Delhi',
        mode: 'Remote',
        experience: '0-1',
        skills: [
            'Figma',
            'HTML',
            'CSS',
            'JavaScript'
        ],
        source: 'Naukri',
        postedDaysAgo: 6,
        salaryRange: '4–7 LPA',
        applyUrl: 'https://designcraft.in/careers/uiux-dev-026',
        description: 'Convert designs into pixel-perfect code. Work with Figma and modern CSS. Focus on accessibility and responsive design. Collaborate with designers closely.'
    },
    {
        id: '27',
        title: 'Site Reliability Engineer',
        company: 'ReliableOps',
        location: 'Pune',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'Kubernetes',
            'Prometheus',
            'Grafana',
            'Go'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 0,
        salaryRange: '12–20 LPA',
        applyUrl: 'https://reliableops.com/careers/sre-027',
        description: 'Ensure high availability of production systems. Monitor and troubleshoot infrastructure. On-call responsibilities. Build reliable systems at scale.'
    },
    {
        id: '28',
        title: 'Database Administrator',
        company: 'DataVault Systems',
        location: 'Chennai',
        mode: 'Onsite',
        experience: '1-3',
        skills: [
            'PostgreSQL',
            'MySQL',
            'MongoDB',
            'Redis'
        ],
        source: 'Indeed',
        postedDaysAgo: 4,
        salaryRange: '8–14 LPA',
        applyUrl: 'https://datavault.io/careers/dba-028',
        description: 'Manage and optimize database systems. Performance tuning and query optimization. Backup and disaster recovery. Database security implementation.'
    },
    {
        id: '29',
        title: 'Technical Writer',
        company: 'DocuPro Solutions',
        location: 'Bangalore',
        mode: 'Remote',
        experience: '0-1',
        skills: [
            'Technical Writing',
            'Markdown',
            'API Documentation',
            'Git'
        ],
        source: 'Naukri',
        postedDaysAgo: 7,
        salaryRange: '4–7 LPA',
        applyUrl: 'https://docupro.com/careers/tech-writer-029',
        description: 'Create technical documentation for APIs and products. Work with engineering teams to understand features. Write clear and concise documentation.'
    },
    {
        id: '30',
        title: 'Solutions Architect Intern',
        company: 'ArchitectHub',
        location: 'Hyderabad',
        mode: 'Hybrid',
        experience: 'Fresher',
        skills: [
            'AWS',
            'System Design',
            'Python',
            'Communication'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 2,
        salaryRange: '₹30k–₹50k/month Internship',
        applyUrl: 'https://architecthub.io/careers/sa-intern-030',
        description: 'Learn to design scalable system architectures. Work with senior architects on real projects. Cloud platform experience. Client-facing role preparation.'
    },
    {
        id: '31',
        title: 'Backend Developer - Node.js',
        company: 'Groww',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'Node.js',
            'Express',
            'MongoDB',
            'Redis'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 1,
        salaryRange: '15–25 LPA',
        applyUrl: 'https://groww.in/careers/backend-node-031',
        description: 'Build backend services for investment platform. High-scale distributed systems. Work with financial data. Fast-growing startup environment.'
    },
    {
        id: '32',
        title: 'Frontend Engineer',
        company: 'Meesho',
        location: 'Bangalore',
        mode: 'Onsite',
        experience: '1-3',
        skills: [
            'React',
            'JavaScript',
            'CSS',
            'Webpack'
        ],
        source: 'Naukri',
        postedDaysAgo: 3,
        salaryRange: '12–20 LPA',
        applyUrl: 'https://meesho.io/careers/frontend-eng-032',
        description: 'Build e-commerce platform for small businesses. Work with React and modern frontend stack. Focus on performance optimization. Impact millions of users.'
    },
    {
        id: '33',
        title: 'Software Engineer Intern',
        company: 'Ola',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: 'Fresher',
        skills: [
            'Java',
            'Spring',
            'Kafka',
            'Cassandra'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 5,
        salaryRange: '₹35k–₹50k/month Internship',
        applyUrl: 'https://www.olacabs.com/careers/swe-intern-033',
        description: 'Work on ride-hailing platform at scale. Learn distributed systems architecture. Java and Spring Boot development. Mentorship from senior engineers.'
    },
    {
        id: '34',
        title: 'Data Scientist (Fresher)',
        company: 'Mu Sigma',
        location: 'Bangalore',
        mode: 'Onsite',
        experience: 'Fresher',
        skills: [
            'Python',
            'R',
            'SQL',
            'Statistics'
        ],
        source: 'Indeed',
        postedDaysAgo: 6,
        salaryRange: '6–9 LPA',
        applyUrl: 'https://www.mu-sigma.com/careers/data-scientist-034',
        description: 'Work on data science problems for Fortune 500 clients. Statistical analysis and modeling. Learn decision science methodology. Rotational program.'
    },
    {
        id: '35',
        title: 'Network Engineer',
        company: 'HCL Technologies',
        location: 'Noida',
        mode: 'Onsite',
        experience: '0-1',
        skills: [
            'Cisco',
            'Networking',
            'CCNA',
            'Linux'
        ],
        source: 'Naukri',
        postedDaysAgo: 4,
        salaryRange: '4–7 LPA',
        applyUrl: 'https://www.hcltech.com/careers/network-eng-035',
        description: 'Manage enterprise network infrastructure. Cisco routing and switching. Network troubleshooting and monitoring. CCNA certification preferred.'
    },
    {
        id: '36',
        title: 'Salesforce Developer',
        company: 'Mphasis',
        location: 'Pune',
        mode: 'Hybrid',
        experience: '0-1',
        skills: [
            'Apex',
            'Visualforce',
            'Lightning',
            'SOQL'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 2,
        salaryRange: '5–9 LPA',
        applyUrl: 'https://www.mphasis.com/careers/salesforce-dev-036',
        description: 'Develop Salesforce solutions for enterprise clients. Apex programming and Lightning components. CRM customization and integration. Certification support.'
    },
    {
        id: '37',
        title: 'Embedded Systems Engineer',
        company: 'Sasken Technologies',
        location: 'Bangalore',
        mode: 'Onsite',
        experience: '0-1',
        skills: [
            'C',
            'C++',
            'RTOS',
            'Microcontrollers'
        ],
        source: 'Indeed',
        postedDaysAgo: 8,
        salaryRange: '5–8 LPA',
        applyUrl: 'https://www.sasken.com/careers/embedded-eng-037',
        description: 'Develop embedded software for IoT devices. Work with microcontrollers and RTOS. Hardware-software integration. Product development lifecycle.'
    },
    {
        id: '38',
        title: 'Game Developer Intern',
        company: 'Nazara Technologies',
        location: 'Mumbai',
        mode: 'Hybrid',
        experience: 'Fresher',
        skills: [
            'Unity',
            'C#',
            '3D Math',
            'Game Design'
        ],
        source: 'Naukri',
        postedDaysAgo: 3,
        salaryRange: '₹20k–₹35k/month Internship',
        applyUrl: 'https://www.nazara.com/careers/game-dev-intern-038',
        description: 'Build mobile games using Unity engine. C# programming and game mechanics. Work with artists and designers. Gaming industry experience.'
    },
    {
        id: '39',
        title: 'Flutter Developer',
        company: 'Yulu Bikes',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'Flutter',
            'Dart',
            'Firebase',
            'REST APIs'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 1,
        salaryRange: '10–18 LPA',
        applyUrl: 'https://www.yulu.bike/careers/flutter-dev-039',
        description: 'Build mobile apps for micromobility platform. Flutter cross-platform development. Real-time tracking features. IoT integration experience.'
    },
    {
        id: '40',
        title: 'Test Automation Engineer',
        company: 'LTI Mindtree',
        location: 'Chennai',
        mode: 'Hybrid',
        experience: '0-1',
        skills: [
            'Selenium',
            'Java',
            'Cucumber',
            'TestNG'
        ],
        source: 'Indeed',
        postedDaysAgo: 5,
        salaryRange: '4–7 LPA',
        applyUrl: 'https://www.ltimindtree.com/careers/test-auto-040',
        description: 'Build automated test frameworks. Selenium WebDriver and BDD with Cucumber. CI/CD integration. Quality assurance best practices.'
    },
    {
        id: '41',
        title: 'Angular Developer',
        company: 'Tech Mahindra',
        location: 'Hyderabad',
        mode: 'Onsite',
        experience: '1-3',
        skills: [
            'Angular',
            'TypeScript',
            'RxJS',
            'NgRx'
        ],
        source: 'Naukri',
        postedDaysAgo: 2,
        salaryRange: '8–14 LPA',
        applyUrl: 'https://www.techmahindra.com/careers/angular-dev-041',
        description: 'Develop enterprise web applications with Angular. State management with NgRx. Reactive programming with RxJS. Large-scale application architecture.'
    },
    {
        id: '42',
        title: 'Python Backend Intern',
        company: 'Postman',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: 'Fresher',
        skills: [
            'Python',
            'FastAPI',
            'PostgreSQL',
            'Docker'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 4,
        salaryRange: '₹40k–₹60k/month Internship',
        applyUrl: 'https://www.postman.com/careers/python-intern-042',
        description: 'Work on API development platform. FastAPI and modern Python. PostgreSQL and Docker. Developer tools focus. High-growth startup.'
    },
    {
        id: '43',
        title: 'Vue.js Developer',
        company: 'Zerodha',
        location: 'Bangalore',
        mode: 'Onsite',
        experience: '1-3',
        skills: [
            'Vue.js',
            'JavaScript',
            'Python',
            'Django'
        ],
        source: 'Naukri',
        postedDaysAgo: 6,
        salaryRange: '12–20 LPA',
        applyUrl: 'https://zerodha.com/careers/vue-dev-043',
        description: 'Build trading platform interfaces. Vue.js frontend with Django backend. Financial technology domain. Flat organization culture.'
    },
    {
        id: '44',
        title: 'AI/ML Intern',
        company: 'Uniphore',
        location: 'Chennai',
        mode: 'Hybrid',
        experience: 'Fresher',
        skills: [
            'Python',
            'NLP',
            'Speech Recognition',
            'Deep Learning'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 3,
        salaryRange: '₹25k–₹40k/month Internship',
        applyUrl: 'https://www.uniphore.com/careers/aiml-intern-044',
        description: 'Work on conversational AI technology. NLP and speech processing. Deep learning model development. Research and product collaboration.'
    },
    {
        id: '45',
        title: 'Go Developer',
        company: 'Gojek',
        location: 'Bangalore',
        mode: 'Onsite',
        experience: '1-3',
        skills: [
            'Go',
            'Microservices',
            'gRPC',
            'Kubernetes'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 0,
        salaryRange: '18–30 LPA',
        applyUrl: 'https://www.gojek.io/careers/go-dev-045',
        description: 'Build high-performance backend services. Go programming and microservices. gRPC and protobuf. Scale systems for millions of users.'
    },
    {
        id: '46',
        title: 'PHP Developer',
        company: 'WooCommerce India',
        location: 'Pune',
        mode: 'Remote',
        experience: '0-1',
        skills: [
            'PHP',
            'Laravel',
            'MySQL',
            'JavaScript'
        ],
        source: 'Indeed',
        postedDaysAgo: 7,
        salaryRange: '4–8 LPA',
        applyUrl: 'https://woocommerce.com/careers/php-dev-046',
        description: 'Develop e-commerce solutions with WooCommerce. PHP and Laravel framework. WordPress plugin development. Remote-first culture.'
    },
    {
        id: '47',
        title: 'Rust Developer',
        company: 'Polygon Labs',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'Rust',
            'Blockchain',
            'WebAssembly',
            'Cryptography'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 2,
        salaryRange: '20–35 LPA',
        applyUrl: 'https://polygon.technology/careers/rust-dev-047',
        description: 'Build blockchain infrastructure in Rust. Zero-knowledge proof systems. WebAssembly development. Cutting-edge crypto technology.'
    },
    {
        id: '48',
        title: 'Business Analyst',
        company: 'Deloitte',
        location: 'Hyderabad',
        mode: 'Onsite',
        experience: 'Fresher',
        skills: [
            'SQL',
            'Excel',
            'PowerPoint',
            'Communication'
        ],
        source: 'Naukri',
        postedDaysAgo: 5,
        salaryRange: '6–10 LPA',
        applyUrl: 'https://www2.deloitte.com/in/careers/ba-048',
        description: 'Analyze business requirements and processes. Work with clients across industries. SQL and data analysis. Consulting career path.'
    },
    {
        id: '49',
        title: 'Power Platform Developer',
        company: 'PwC India',
        location: 'Mumbai',
        mode: 'Hybrid',
        experience: '0-1',
        skills: [
            'Power Apps',
            'Power Automate',
            'Power BI',
            'SharePoint'
        ],
        source: 'Indeed',
        postedDaysAgo: 4,
        salaryRange: '5–9 LPA',
        applyUrl: 'https://www.pwc.in/careers/power-platform-049',
        description: 'Build low-code solutions with Microsoft Power Platform. Power Apps and Power Automate. Business process automation. Enterprise consulting.'
    },
    {
        id: '50',
        title: 'ServiceNow Developer',
        company: 'WNS Global',
        location: 'Pune',
        mode: 'Onsite',
        experience: '0-1',
        skills: [
            'ServiceNow',
            'JavaScript',
            'ITSM',
            'Workflow'
        ],
        source: 'Naukri',
        postedDaysAgo: 6,
        salaryRange: '4–7 LPA',
        applyUrl: 'https://www.wns.com/careers/servicenow-050',
        description: 'Develop ServiceNow applications and workflows. ITSM process implementation. JavaScript and Glide API. Enterprise service management.'
    },
    {
        id: '51',
        title: 'Cybersecurity Intern',
        company: 'FireEye Mandiant',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: 'Fresher',
        skills: [
            'Threat Intelligence',
            'Malware Analysis',
            'Python',
            'SIEM'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 3,
        salaryRange: '₹25k–₹40k/month Internship',
        applyUrl: 'https://www.mandiant.com/careers/cyber-intern-051',
        description: 'Learn advanced cybersecurity techniques. Threat hunting and incident response. Malware analysis and reverse engineering. Global security exposure.'
    },
    {
        id: '52',
        title: 'SAP Consultant',
        company: 'Infosys',
        location: 'Bangalore',
        mode: 'Onsite',
        experience: 'Fresher',
        skills: [
            'SAP',
            'ABAP',
            'Business Process',
            'Communication'
        ],
        source: 'Naukri',
        postedDaysAgo: 8,
        salaryRange: '5–8 LPA',
        applyUrl: 'https://careers.infosys.com/jobs/sap-consultant-052',
        description: 'Implement SAP solutions for enterprise clients. ABAP programming and configuration. Business process understanding. Extensive training provided.'
    },
    {
        id: '53',
        title: 'ETL Developer',
        company: 'TCS',
        location: 'Chennai',
        mode: 'Hybrid',
        experience: '0-1',
        skills: [
            'Informatica',
            'SQL',
            'Data Warehousing',
            'Unix'
        ],
        source: 'Indeed',
        postedDaysAgo: 2,
        salaryRange: '4–7 LPA',
        applyUrl: 'https://www.tcs.com/careers/etl-dev-053',
        description: 'Build data integration pipelines with Informatica. ETL development and optimization. Data warehousing concepts. Enterprise data management.'
    },
    {
        id: '54',
        title: 'RPA Developer',
        company: 'Automation Anywhere',
        location: 'Pune',
        mode: 'Hybrid',
        experience: '0-1',
        skills: [
            'RPA',
            'Automation Anywhere',
            'VBScript',
            'Process Analysis'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 4,
        salaryRange: '5–9 LPA',
        applyUrl: 'https://www.automationanywhere.com/careers/rpa-dev-054',
        description: 'Develop robotic process automation solutions. Automation Anywhere platform. Process analysis and optimization. Bot development and deployment.'
    },
    {
        id: '55',
        title: 'React Native Developer',
        company: 'InMobi',
        location: 'Bangalore',
        mode: 'Onsite',
        experience: '1-3',
        skills: [
            'React Native',
            'iOS',
            'Android',
            'Mobile Ads'
        ],
        source: 'Naukri',
        postedDaysAgo: 1,
        salaryRange: '12–20 LPA',
        applyUrl: 'https://www.inmobi.com/careers/react-native-055',
        description: 'Build mobile advertising SDKs with React Native. Cross-platform mobile development. Ad tech domain experience. Scale to billions of impressions.'
    },
    {
        id: '56',
        title: 'Computer Vision Engineer',
        company: 'Ola Electric',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'Python',
            'OpenCV',
            'TensorFlow',
            'C++'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 5,
        salaryRange: '15–25 LPA',
        applyUrl: 'https://www.olaelectric.com/careers/cv-eng-056',
        description: 'Develop computer vision systems for EVs. Object detection and tracking. Embedded vision deployment. Autonomous vehicle technology.'
    },
    {
        id: '57',
        title: 'NLP Engineer',
        company: 'Vernacular.ai',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'Python',
            'NLP',
            'Transformers',
            'Speech Recognition'
        ],
        source: 'Indeed',
        postedDaysAgo: 3,
        salaryRange: '12–22 LPA',
        applyUrl: 'https://www.vernacular.ai/careers/nlp-eng-057',
        description: 'Build voice AI solutions for Indian languages. NLP and speech processing. Transformer models and BERT. Multilingual AI challenges.'
    },
    {
        id: '58',
        title: 'Firmware Engineer',
        company: 'Ather Energy',
        location: 'Bangalore',
        mode: 'Onsite',
        experience: '0-1',
        skills: [
            'C',
            'Embedded C',
            'RTOS',
            'CAN Protocol'
        ],
        source: 'Naukri',
        postedDaysAgo: 6,
        salaryRange: '6–10 LPA',
        applyUrl: 'https://www.atherenergy.com/careers/firmware-058',
        description: 'Develop firmware for electric scooters. Embedded systems and RTOS. Vehicle communication protocols. Hardware-software integration.'
    },
    {
        id: '59',
        title: 'Platform Engineer',
        company: 'Razorpay',
        location: 'Bangalore',
        mode: 'Hybrid',
        experience: '1-3',
        skills: [
            'Go',
            'Kubernetes',
            'Terraform',
            'AWS'
        ],
        source: 'LinkedIn',
        postedDaysAgo: 0,
        salaryRange: '18–30 LPA',
        applyUrl: 'https://razorpay.com/careers/platform-eng-059',
        description: 'Build internal developer platform. Infrastructure automation and tooling. Kubernetes and cloud-native technologies. Platform engineering best practices.'
    },
    {
        id: '60',
        title: 'Product Manager Intern',
        company: 'Urban Company',
        location: 'Gurgaon',
        mode: 'Hybrid',
        experience: 'Fresher',
        skills: [
            'Product Management',
            'Analytics',
            'SQL',
            'Communication'
        ],
        source: 'Indeed',
        postedDaysAgo: 4,
        salaryRange: '₹35k–₹50k/month Internship',
        applyUrl: 'https://www.urbancompany.com/careers/pm-intern-060',
        description: 'Learn product management in home services marketplace. Data-driven decision making. Cross-functional collaboration. Full-time conversion opportunity.'
    }
];
const locations = [
    'Bangalore',
    'Hyderabad',
    'Pune',
    'Chennai',
    'Mumbai',
    'Delhi',
    'Noida',
    'Gurgaon',
    'Kolkata'
];
const modes = [
    'Remote',
    'Hybrid',
    'Onsite'
];
const experiences = [
    'Fresher',
    '0-1',
    '1-3',
    '3-5'
];
const sources = [
    'LinkedIn',
    'Naukri',
    'Indeed'
];
}),
"[project]/src/app/settings/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Settings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jobsData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/jobsData.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function Settings() {
    const [preferences, setPreferences] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        roleKeywords: '',
        preferredLocations: [],
        preferredMode: [],
        experienceLevel: '',
        skills: '',
        minMatchScore: 40
    });
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const stored = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getPreferences"])();
        if (stored) {
            setPreferences(stored);
        }
    }, []);
    const handleSubmit = (e)=>{
        e.preventDefault();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["savePreferences"])(preferences);
        setSaved(true);
        setTimeout(()=>setSaved(false), 3000);
    };
    const handleLocationToggle = (location)=>{
        setPreferences((prev)=>({
                ...prev,
                preferredLocations: prev.preferredLocations.includes(location) ? prev.preferredLocations.filter((l)=>l !== location) : [
                    ...prev.preferredLocations,
                    location
                ]
            }));
    };
    const handleModeToggle = (mode)=>{
        setPreferences((prev)=>({
                ...prev,
                preferredMode: prev.preferredMode.includes(mode) ? prev.preferredMode.filter((m)=>m !== mode) : [
                    ...prev.preferredMode,
                    mode
                ]
            }));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[#F7F6F3] py-8",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "font-serif text-4xl font-semibold text-[#111111] mb-2",
                            children: "Settings"
                        }, void 0, false, {
                            fileName: "[project]/src/app/settings/page.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[#6B6B6B]",
                            children: "Configure your job preferences for intelligent matching"
                        }, void 0, false, {
                            fileName: "[project]/src/app/settings/page.tsx",
                            lineNumber: 56,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/settings/page.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleSubmit,
                    className: "space-y-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white border border-[#E0DED9] rounded-lg p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "block font-serif text-lg font-semibold text-[#111111] mb-2",
                                    children: "Role Keywords"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-[#6B6B6B] mb-4",
                                    children: "Enter keywords for roles you are interested in (comma-separated)"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 65,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    value: preferences.roleKeywords,
                                    onChange: (e)=>setPreferences((prev)=>({
                                                ...prev,
                                                roleKeywords: e.target.value
                                            })),
                                    placeholder: "e.g., Software Engineer, Frontend, React",
                                    className: "w-full px-4 py-3 border border-[#E0DED9] rounded text-[#111111] focus:outline-none focus:border-[#8B0000]"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 68,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/settings/page.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white border border-[#E0DED9] rounded-lg p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "block font-serif text-lg font-semibold text-[#111111] mb-2",
                                    children: "Preferred Locations"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-[#6B6B6B] mb-4",
                                    children: "Select cities where you would like to work"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 82,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 md:grid-cols-3 gap-3",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jobsData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["locations"].map((location)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "flex items-center space-x-3 p-3 border border-[#E0DED9] rounded cursor-pointer hover:border-[#8B0000] transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "checkbox",
                                                    checked: preferences.preferredLocations.includes(location),
                                                    onChange: ()=>handleLocationToggle(location),
                                                    className: "w-4 h-4 text-[#8B0000] border-[#E0DED9] rounded focus:ring-[#8B0000]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/settings/page.tsx",
                                                    lineNumber: 91,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[#111111]",
                                                    children: location
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/settings/page.tsx",
                                                    lineNumber: 97,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, location, true, {
                                            fileName: "[project]/src/app/settings/page.tsx",
                                            lineNumber: 87,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 85,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/settings/page.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white border border-[#E0DED9] rounded-lg p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "block font-serif text-lg font-semibold text-[#111111] mb-2",
                                    children: "Preferred Work Mode"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 105,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-[#6B6B6B] mb-4",
                                    children: "Select your preferred work arrangements"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 108,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-3",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jobsData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["modes"].map((mode)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "flex items-center space-x-3 px-4 py-3 border border-[#E0DED9] rounded cursor-pointer hover:border-[#8B0000] transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    type: "checkbox",
                                                    checked: preferences.preferredMode.includes(mode),
                                                    onChange: ()=>handleModeToggle(mode),
                                                    className: "w-4 h-4 text-[#8B0000] border-[#E0DED9] rounded focus:ring-[#8B0000]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/settings/page.tsx",
                                                    lineNumber: 117,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[#111111]",
                                                    children: mode
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/settings/page.tsx",
                                                    lineNumber: 123,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, mode, true, {
                                            fileName: "[project]/src/app/settings/page.tsx",
                                            lineNumber: 113,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 111,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/settings/page.tsx",
                            lineNumber: 104,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white border border-[#E0DED9] rounded-lg p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "block font-serif text-lg font-semibold text-[#111111] mb-2",
                                    children: "Experience Level"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 131,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-[#6B6B6B] mb-4",
                                    children: "Select your target experience level"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 134,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    value: preferences.experienceLevel,
                                    onChange: (e)=>setPreferences((prev)=>({
                                                ...prev,
                                                experienceLevel: e.target.value
                                            })),
                                    className: "w-full px-4 py-3 border border-[#E0DED9] rounded text-[#111111] focus:outline-none focus:border-[#8B0000] bg-white",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "",
                                            children: "Select experience level"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/settings/page.tsx",
                                            lineNumber: 142,
                                            columnNumber: 15
                                        }, this),
                                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$jobsData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["experiences"].map((exp)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: exp,
                                                children: exp
                                            }, exp, false, {
                                                fileName: "[project]/src/app/settings/page.tsx",
                                                lineNumber: 144,
                                                columnNumber: 17
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 137,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/settings/page.tsx",
                            lineNumber: 130,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white border border-[#E0DED9] rounded-lg p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "block font-serif text-lg font-semibold text-[#111111] mb-2",
                                    children: "Your Skills"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 151,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-[#6B6B6B] mb-4",
                                    children: "Enter your technical skills (comma-separated)"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 154,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    value: preferences.skills,
                                    onChange: (e)=>setPreferences((prev)=>({
                                                ...prev,
                                                skills: e.target.value
                                            })),
                                    placeholder: "e.g., JavaScript, React, Node.js, Python",
                                    className: "w-full px-4 py-3 border border-[#E0DED9] rounded text-[#111111] focus:outline-none focus:border-[#8B0000]"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 157,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/settings/page.tsx",
                            lineNumber: 150,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white border border-[#E0DED9] rounded-lg p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "block font-serif text-lg font-semibold text-[#111111] mb-2",
                                    children: "Minimum Match Score"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 168,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-[#6B6B6B] mb-4",
                                    children: "Only show jobs with a match score above this threshold"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 171,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center space-x-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "range",
                                            min: "0",
                                            max: "100",
                                            value: preferences.minMatchScore,
                                            onChange: (e)=>setPreferences((prev)=>({
                                                        ...prev,
                                                        minMatchScore: parseInt(e.target.value)
                                                    })),
                                            className: "flex-1 h-2 bg-[#E0DED9] rounded-lg appearance-none cursor-pointer accent-[#8B0000]"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/settings/page.tsx",
                                            lineNumber: 175,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-lg font-semibold text-[#8B0000] w-16 text-right",
                                            children: [
                                                preferences.minMatchScore,
                                                "%"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/settings/page.tsx",
                                            lineNumber: 183,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 174,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/settings/page.tsx",
                            lineNumber: 167,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center space-x-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    className: "px-8 py-3 text-base font-medium bg-[#8B0000] text-white rounded hover:bg-[#6B0000] transition-colors",
                                    children: "Save Preferences"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 191,
                                    columnNumber: 13
                                }, this),
                                saved && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[#4A7C59] font-medium",
                                    children: "Preferences saved successfully!"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/settings/page.tsx",
                                    lineNumber: 198,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/settings/page.tsx",
                            lineNumber: 190,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/settings/page.tsx",
                    lineNumber: 59,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/settings/page.tsx",
            lineNumber: 53,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/settings/page.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=src_c8fbe0ea._.js.map