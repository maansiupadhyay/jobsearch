// Mock Job Database
const jobsDatabase = [
    {
        id: 1,
        title: "Senior Frontend Developer",
        company: "TechFlow Solutions",
        companyLogo: "TF",
        location: "San Francisco, CA",
        type: "Full-time",
        remote: true,
        salary: "$120K - $160K",
        salaryMin: 120000,
        salaryMax: 160000,
        experience: "5+ years",
        category: "Engineering",
        skills: ["React", "TypeScript", "Node.js", "GraphQL"],
        description: "We're looking for an experienced Frontend Developer to join our growing team and help build the next generation of our product.",
        requirements: [
            "5+ years of experience with React and modern JavaScript",
            "Strong understanding of TypeScript and type systems",
            "Experience with GraphQL and REST APIs",
            "Excellent problem-solving skills",
            "Strong communication and collaboration abilities"
        ],
        responsibilities: [
            "Design and implement new features using React",
            "Write clean, maintainable, and well-tested code",
            "Collaborate with designers and backend engineers",
            "Mentor junior developers and conduct code reviews",
            "Contribute to architectural decisions"
        ],
        benefits: [
            "Competitive salary and equity",
            "Health, dental, and vision insurance",
            "Flexible working hours",
            "Remote-friendly culture",
            "Professional development budget"
        ],
        posted: "2 days ago",
        postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        badge: "featured",
        applicants: 45,
        status: "active"
    },
    {
        id: 2,
        title: "Product Designer",
        company: "DesignHub Co",
        companyLogo: "DH",
        location: "New York, NY",
        type: "Full-time",
        remote: false,
        salary: "$90K - $130K",
        salaryMin: 90000,
        salaryMax: 130000,
        experience: "3+ years",
        category: "Design",
        skills: ["Figma", "UI/UX", "Prototyping", "User Research"],
        description: "Join our design team to create beautiful and intuitive user experiences for millions of users worldwide.",
        requirements: [
            "3+ years of product design experience",
            "Proficiency in Figma or similar design tools",
            "Strong portfolio demonstrating UI/UX skills",
            "Experience conducting user research",
            "Excellent visual design skills"
        ],
        responsibilities: [
            "Design user interfaces for web and mobile applications",
            "Create prototypes and design specifications",
            "Conduct user research and usability testing",
            "Collaborate with product and engineering teams",
            "Maintain and evolve design system"
        ],
        benefits: [
            "Competitive compensation package",
            "Comprehensive health benefits",
            "Unlimited PTO",
            "Creative workspace in Manhattan",
            "Learning and development stipend"
        ],
        posted: "1 week ago",
        postedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        badge: "new",
        applicants: 78,
        status: "active"
    },
    {
        id: 3,
        title: "Backend Engineer",
        company: "CloudScale Inc",
        companyLogo: "CS",
        location: "Austin, TX",
        type: "Full-time",
        remote: true,
        salary: "$130K - $180K",
        salaryMin: 130000,
        salaryMax: 180000,
        experience: "4+ years",
        category: "Engineering",
        skills: ["Python", "AWS", "Kubernetes", "PostgreSQL"],
        description: "Build scalable backend systems that power our cloud infrastructure platform used by thousands of companies.",
        requirements: [
            "4+ years of backend development experience",
            "Strong proficiency in Python or Go",
            "Experience with AWS or similar cloud platforms",
            "Knowledge of containerization and Kubernetes",
            "Database design and optimization skills"
        ],
        responsibilities: [
            "Design and build scalable backend services",
            "Optimize system performance and reliability",
            "Implement CI/CD pipelines",
            "Write technical documentation",
            "Participate in on-call rotations"
        ],
        benefits: [
            "Top-tier compensation",
            "Remote-first culture",
            "Stock options",
            "Home office stipend",
            "Annual company retreats"
        ],
        posted: "3 days ago",
        postedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        badge: "urgent",
        applicants: 32,
        status: "active"
    },
    {
        id: 4,
        title: "DevOps Engineer",
        company: "InfraCore Systems",
        companyLogo: "IC",
        location: "Seattle, WA",
        type: "Full-time",
        remote: true,
        salary: "$140K - $190K",
        salaryMin: 140000,
        salaryMax: 190000,
        experience: "5+ years",
        category: "Engineering",
        skills: ["Docker", "Terraform", "CI/CD", "Linux"],
        description: "Lead our infrastructure team and help us scale our systems to serve millions of users globally.",
        requirements: [
            "5+ years of DevOps/SRE experience",
            "Expert knowledge of Docker and Kubernetes",
            "Experience with Infrastructure as Code (Terraform)",
            "Strong Linux administration skills",
            "Monitoring and logging expertise"
        ],
        responsibilities: [
            "Design and maintain cloud infrastructure",
            "Implement automation and monitoring solutions",
            "Ensure system security and compliance",
            "Lead incident response and postmortems",
            "Mentor team members on best practices"
        ],
        benefits: [
            "Industry-leading salary",
            "Comprehensive benefits package",
            "Flexible schedule",
            "Conference attendance budget",
            "Sabbatical program"
        ],
        posted: "5 days ago",
        postedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        badge: "remote",
        applicants: 28,
        status: "active"
    },
    {
        id: 5,
        title: "Marketing Manager",
        company: "GrowthLabs",
        companyLogo: "GL",
        location: "Los Angeles, CA",
        type: "Full-time",
        remote: false,
        salary: "$85K - $120K",
        salaryMin: 85000,
        salaryMax: 120000,
        experience: "4+ years",
        category: "Marketing",
        skills: ["Digital Marketing", "SEO", "Analytics", "Content Strategy"],
        description: "Drive our marketing strategy and help us reach new audiences through innovative campaigns.",
        requirements: [
            "4+ years of marketing experience",
            "Strong analytical and data-driven mindset",
            "Experience with SEO and content marketing",
            "Excellent written and verbal communication",
            "Proficiency in marketing analytics tools"
        ],
        responsibilities: [
            "Develop and execute marketing strategies",
            "Manage multi-channel marketing campaigns",
            "Analyze campaign performance and optimize",
            "Collaborate with sales and product teams",
            "Lead a team of marketing specialists"
        ],
        benefits: [
            "Competitive salary",
            "Performance bonuses",
            "Health and wellness programs",
            "Professional development opportunities",
            "Creative office environment"
        ],
        posted: "1 day ago",
        postedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        badge: "featured",
        applicants: 56,
        status: "active"
    },
    {
        id: 6,
        title: "Data Scientist",
        company: "DataMind AI",
        companyLogo: "DM",
        location: "Boston, MA",
        type: "Full-time",
        remote: true,
        salary: "$125K - $170K",
        salaryMin: 125000,
        salaryMax: 170000,
        experience: "3+ years",
        category: "Data Science",
        skills: ["Python", "Machine Learning", "SQL", "TensorFlow"],
        description: "Apply machine learning to solve complex business problems and drive data-informed decisions.",
        requirements: [
            "3+ years of data science experience",
            "Strong programming skills in Python",
            "Experience with ML frameworks (TensorFlow, PyTorch)",
            "Statistical analysis and modeling expertise",
            "MS/PhD in related field preferred"
        ],
        responsibilities: [
            "Develop and deploy machine learning models",
            "Analyze large datasets for insights",
            "Collaborate with engineering to productionize models",
            "Present findings to stakeholders",
            "Stay current with ML research"
        ],
        benefits: [
            "Competitive compensation",
            "Research publication opportunities",
            "Conference travel budget",
            "Flexible work arrangements",
            "Cutting-edge computing resources"
        ],
        posted: "4 days ago",
        postedDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        badge: "new",
        applicants: 89,
        status: "active"
    },
    {
        id: 7,
        title: "Mobile Developer (iOS)",
        company: "AppVenture",
        companyLogo: "AV",
        location: "Denver, CO",
        type: "Full-time",
        remote: true,
        salary: "$110K - $150K",
        salaryMin: 110000,
        salaryMax: 150000,
        experience: "4+ years",
        category: "Engineering",
        skills: ["Swift", "iOS", "SwiftUI", "Core Data"],
        description: "Build beautiful iOS applications used by millions of users. Join our mobile team today!",
        requirements: [
            "4+ years of iOS development experience",
            "Proficiency in Swift and SwiftUI",
            "Understanding of iOS design patterns",
            "Experience with App Store submission process",
            "Strong debugging and testing skills"
        ],
        responsibilities: [
            "Develop and maintain iOS applications",
            "Implement new features and improvements",
            "Ensure high app quality and performance",
            "Collaborate with designers and backend teams",
            "Write unit and integration tests"
        ],
        benefits: [
            "Competitive salary",
            "Remote work flexibility",
            "Latest Apple hardware",
            "Health benefits",
            "Stock options"
        ],
        posted: "6 days ago",
        postedDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
        badge: null,
        applicants: 41,
        status: "active"
    },
    {
        id: 8,
        title: "HR Business Partner",
        company: "PeopleFirst HR",
        companyLogo: "PF",
        location: "Chicago, IL",
        type: "Full-time",
        remote: false,
        salary: "$75K - $100K",
        salaryMin: 75000,
        salaryMax: 100000,
        experience: "5+ years",
        category: "Human Resources",
        skills: ["HRIS", "Talent Management", "Employee Relations", "Compliance"],
        description: "Partner with business leaders to develop HR strategies that drive organizational success.",
        requirements: [
            "5+ years of HR experience",
            "SHRM-CP or PHR certification preferred",
            "Experience with HRIS systems",
            "Strong interpersonal skills",
            "Knowledge of employment law"
        ],
        responsibilities: [
            "Provide strategic HR guidance to leaders",
            "Manage employee relations issues",
            "Lead talent acquisition initiatives",
            "Develop HR policies and programs",
            "Ensure compliance with regulations"
        ],
        benefits: [
            "Competitive salary",
            "Comprehensive benefits",
            "Professional development",
            "Work-life balance focus",
            "Downtown office location"
        ],
        posted: "2 weeks ago",
        postedDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
        badge: null,
        applicants: 34,
        status: "active"
    },
    {
        id: 9,
        title: "Full Stack Developer",
        company: "WebCraft Studios",
        companyLogo: "WC",
        location: "Portland, OR",
        type: "Full-time",
        remote: true,
        salary: "$100K - $140K",
        salaryMin: 100000,
        salaryMax: 140000,
        experience: "3+ years",
        category: "Engineering",
        skills: ["React", "Node.js", "MongoDB", "AWS"],
        description: "Build end-to-end web applications as part of our innovative development team.",
        requirements: [
            "3+ years of full stack experience",
            "Proficiency in React and Node.js",
            "Experience with NoSQL databases",
            "Cloud platform knowledge (AWS/GCP)",
            "Strong problem-solving abilities"
        ],
        responsibilities: [
            "Develop features across the full stack",
            "Design database schemas and APIs",
            "Deploy and monitor applications",
            "Participate in agile processes",
            "Contribute to technical decisions"
        ],
        benefits: [
            "Competitive pay",
            "Remote-first culture",
            "Health insurance",
            "Learning budget",
            "Flexible hours"
        ],
        posted: "3 days ago",
        postedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        badge: "remote",
        applicants: 62,
        status: "active"
    },
    {
        id: 10,
        title: "Sales Executive",
        company: "SalesForce Pro",
        companyLogo: "SP",
        location: "Miami, FL",
        type: "Full-time",
        remote: false,
        salary: "$70K - $120K + Commission",
        salaryMin: 70000,
        salaryMax: 120000,
        experience: "3+ years",
        category: "Sales",
        skills: ["B2B Sales", "CRM", "Negotiation", "Lead Generation"],
        description: "Drive revenue growth by building relationships with enterprise clients.",
        requirements: [
            "3+ years of B2B sales experience",
            "Track record of meeting quotas",
            "CRM proficiency (Salesforce preferred)",
            "Excellent presentation skills",
            "Self-motivated and goal-oriented"
        ],
        responsibilities: [
            "Identify and pursue new business opportunities",
            "Build and maintain client relationships",
            "Conduct product demonstrations",
            "Negotiate and close deals",
            "Collaborate with marketing team"
        ],
        benefits: [
            "Base salary + uncapped commission",
            "Health and dental coverage",
            "Car allowance",
            "President's Club trips",
            "Career advancement opportunities"
        ],
        posted: "1 week ago",
        postedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        badge: "urgent",
        applicants: 23,
        status: "active"
    },
    {
        id: 11,
        title: "UX Researcher",
        company: "UserInsight Labs",
        companyLogo: "UI",
        location: "San Diego, CA",
        type: "Full-time",
        remote: true,
        salary: "$95K - $125K",
        salaryMin: 95000,
        salaryMax: 125000,
        experience: "3+ years",
        category: "Design",
        skills: ["User Research", "Usability Testing", "Data Analysis", "Interviews"],
        description: "Lead user research initiatives to inform product decisions and improve user experiences.",
        requirements: [
            "3+ years of UX research experience",
            "Experience with various research methodologies",
            "Strong analytical and synthesis skills",
            "Excellent communication abilities",
            "Portfolio of research projects"
        ],
        responsibilities: [
            "Plan and conduct user research studies",
            "Analyze and synthesize research findings",
            "Present insights to stakeholders",
            "Collaborate with design and product teams",
            "Develop research best practices"
        ],
        benefits: [
            "Competitive salary",
            "Research tools budget",
            "Remote flexibility",
            "Conference attendance",
            "Comprehensive benefits"
        ],
        posted: "5 days ago",
        postedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        badge: null,
        applicants: 37,
        status: "active"
    },
    {
        id: 12,
        title: "Financial Analyst",
        company: "FinanceCore",
        companyLogo: "FC",
        location: "New York, NY",
        type: "Full-time",
        remote: false,
        salary: "$80K - $110K",
        salaryMin: 80000,
        salaryMax: 110000,
        experience: "2+ years",
        category: "Finance",
        skills: ["Financial Modeling", "Excel", "SQL", "Forecasting"],
        description: "Analyze financial data and provide insights to support strategic business decisions.",
        requirements: [
            "2+ years of financial analysis experience",
            "Advanced Excel and modeling skills",
            "Experience with financial reporting",
            "Strong attention to detail",
            "CFA or MBA preferred"
        ],
        responsibilities: [
            "Build financial models and forecasts",
            "Prepare monthly and quarterly reports",
            "Analyze variance and trends",
            "Support budgeting processes",
            "Present findings to leadership"
        ],
        benefits: [
            "Competitive compensation",
            "Annual bonus",
            "CFA sponsorship",
            "401(k) matching",
            "Wall Street location"
        ],
        posted: "4 days ago",
        postedDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        badge: "new",
        applicants: 52,
        status: "active"
    }
];

// Categories for filtering
const categories = [
    "All Categories",
    "Engineering",
    "Design",
    "Marketing",
    "Sales",
    "Data Science",
    "Human Resources",
    "Finance"
];

// Job types for filtering
const jobTypes = [
    "All Types",
    "Full-time",
    "Part-time",
    "Contract",
    "Internship"
];

// Locations for filtering
const locations = [
    "All Locations",
    "San Francisco, CA",
    "New York, NY",
    "Austin, TX",
    "Seattle, WA",
    "Los Angeles, CA",
    "Boston, MA",
    "Denver, CO",
    "Chicago, IL",
    "Portland, OR",
    "Miami, FL",
    "San Diego, CA",
    "Remote"
];

// Mock applications data
const applicationsDatabase = [
    {
        id: 1,
        jobId: 1,
        applicantName: "John Smith",
        email: "john.smith@email.com",
        phone: "+1 (555) 123-4567",
        resume: "john_smith_resume.pdf",
        coverLetter: "I am excited to apply for the Senior Frontend Developer position...",
        appliedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        status: "pending"
    },
    {
        id: 2,
        jobId: 1,
        applicantName: "Sarah Johnson",
        email: "sarah.j@email.com",
        phone: "+1 (555) 234-5678",
        resume: "sarah_johnson_cv.pdf",
        coverLetter: "With 6 years of experience in frontend development...",
        appliedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        status: "reviewed"
    },
    {
        id: 3,
        jobId: 2,
        applicantName: "Michael Chen",
        email: "m.chen@email.com",
        phone: "+1 (555) 345-6789",
        resume: "michael_chen_portfolio.pdf",
        coverLetter: "As a passionate product designer...",
        appliedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        status: "accepted"
    },
    {
        id: 4,
        jobId: 3,
        applicantName: "Emily Davis",
        email: "emily.davis@email.com",
        phone: "+1 (555) 456-7890",
        resume: "emily_davis_resume.pdf",
        coverLetter: "I would love to contribute to CloudScale...",
        appliedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        status: "pending"
    },
    {
        id: 5,
        jobId: 1,
        applicantName: "David Wilson",
        email: "david.w@email.com",
        phone: "+1 (555) 567-8901",
        resume: "david_wilson_cv.pdf",
        coverLetter: "Your company's mission aligns perfectly with my goals...",
        appliedDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        status: "rejected"
    }
];

// Seeker's applications (when user is a seeker)
const seekerApplications = [
    {
        id: 1,
        jobId: 1,
        job: jobsDatabase[0],
        appliedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        status: "reviewed"
    },
    {
        id: 2,
        jobId: 3,
        job: jobsDatabase[2],
        appliedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        status: "pending"
    },
    {
        id: 3,
        jobId: 6,
        job: jobsDatabase[5],
        appliedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        status: "accepted"
    }
];

// Recruiter's posted jobs
const recruiterJobs = [
    { ...jobsDatabase[0], recruiterStats: { views: 1250, applications: 45 } },
    { ...jobsDatabase[2], recruiterStats: { views: 890, applications: 32 } },
    { ...jobsDatabase[3], recruiterStats: { views: 720, applications: 28 } }
];
