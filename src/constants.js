// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import vercelLogo from './assets/tech_logo/vercel.png';

// Experience Section Logo's
import creArtLogo from './assets/company_logo/CreArt.png';
import brainyBeamLogo from './assets/company_logo/BrainyBeam.png';

// Education Section Logo's
import gecLogo from './assets/education_logo/GEC.png';
import gpdLogo from './assets/education_logo/GPD.jpg';

// Project Section Logo's
import skillTrackerLogo from './assets/work_logo/Skill-Tracker.png';
import genAiLogo from './assets/work_logo/genai.png';
import gtuStudentHubLogo from './assets/work_logo/GTUStudentHub.png';
import localFoodShareLogo from './assets/work_logo/Local-food-share.png';
import typingMasterLogo from './assets/work_logo/Typing-Master.png';
import macOsPortfolioLogo from './assets/work_logo/starting-soon.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', logo: htmlLogo },
      { name: 'CSS3', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React.js', logo: reactjsLogo },
      { name: 'SASS', logo: sassLogo },
    ],
  },
  {
    title: 'Backend & Database',
    skills: [
      { name: 'Node.js', logo: nodejsLogo },
      { name: 'Express.js', logo: expressjsLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'MySQL', logo: mysqlLogo },
    ],
  },
  {
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'SQL', logo: mysqlLogo },
      { name: 'Python', logo: pythonLogo },
    ],
  },
  {
    title: 'Tools & AI',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Rander', logo: null },
      { name: 'postman', logo: postmanLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: creArtLogo,
      role: "React.js Intern",
      company: "CreArt Solutions Pvt. Ltd.",
      date: "03 July 2026 – 17 July 2026",
      certificate:
        "https://drive.google.com/file/d/1Cgc2lyX4eYXnWwq6rJI-LgbNCX48IgNZ/view?usp=drivesdk",
      project: {
        name: "StockScope",
        url: "https://stockscope-nine.vercel.app/",
      },
      desc: "Developed React.js components using Hooks and implemented API integration, CRUD operations, and database connectivity using Express.js and MySQL.",
      skills: [
        "React.js",
        "Hooks",
        "API Integration",
        "CRUD",
        "Express.js",
        "MySQL",
      ],
    },
    {
      id: 1,
      img: brainyBeamLogo,
      role: "Web Development Intern",
      company: "BrainyBeam Technologies Pvt. Ltd.",
      date: "September 2022 – October 2022",
      desc: "Worked on responsive web interfaces using HTML, CSS, and JavaScript. Collaborated in a small team and learned professional development workflow.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: gecLogo,
      school: "Government Engineering College (GEC), Modasa",
      date: "2024 – Present",
      grade: "7.72 CGPA",
      documentLabel: "View Result",
      documentUrl:
        "https://drive.google.com/file/d/1UlPXkQbzD9_ufuj9tdTbASyNMTkOtMEV/view?usp=drivesdk",
      desc: "Status: Currently Pursuing.",
      degree: "Bachelor of Engineering – Computer Engineering",
    },
    {
      id: 1,
      img: gpdLogo,
      school: "Government Polytechnic, Dahod (GPD)",
      date: "2021 – 2024",
      grade: "7.83 CGPA",
      documentLabel: "View Certificate",
      documentUrl:
        "https://drive.google.com/file/d/1pFPpI-H8BZ_77RDHuZPnD92xJqqh3s_9/view?usp=drivesdk",
      desc: "Status: Completed. Achievement: First Class with Distinction.",
      degree: "Diploma – Computer Engineering",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Skill Tracker & Personalized Roadmap Generator",
      description:
        "A full-stack application for tracking skills, monitoring progress and generating personalized learning roadmaps.",
      image: skillTrackerLogo,
      tags: [
        "React 19",
        "Vite",
        "Tailwind CSS",
        "React Router",
        "Axios",
        "Node.js",
        "Express.js",
        "Firebase",
        "JWT",
      ],
      github:
        "https://github.com/pankajbaria712/Skill-Tracker-and-Personalized-Roadmap-Generator",
      webapp: "https://skill-tracker-and-personalized-road.vercel.app/",
    },
    {
      id: 1,
      title: "GenAI Job Prep",
      description:
        "An AI-powered job preparation platform featuring resume and job description analysis, skill-gap detection, and AI-generated interview preparation.",
      image: genAiLogo,
      tags: [
        "React",
        "Vite",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Gemini AI",
        "JWT",
      ],
      github: "https://github.com/pankajbaria712/genai-job-prep",
      webapp: "https://genai-job-prep-delta.vercel.app/",
    },
    {
      id: 2,
      title: "GTU Student Hub",
      description:
        "An educational platform for GTU students providing semester-wise study materials, notes, previous-year question papers, and MCQ practice.",
      image: gtuStudentHubLogo,
      tags: [
        "Next.js 14",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "PostgreSQL",
        "Razorpay",
      ],
      github: "https://github.com/pankajbaria712/student-platform",
      webapp: "https://gtustudenthub.vercel.app/",
    },
    {
      id: 3,
      title: "Local Food Share",
      description:
        "A food-sharing platform connecting food donors, NGOs, and volunteers to distribute surplus food to people in need.",
      image: localFoodShareLogo,
      tags: [
        "React.js",
        "Tailwind CSS",
        "Axios",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
      ],
      github: "https://github.com/pankajbaria712/local-food-platform",
      webapp: "https://local-food-platform.vercel.app/",
    },
    {
      id: 4,
      title: "Learn & Practice Typing",
      description:
        "An interactive typing platform featuring practice, WPM and accuracy tracking, user dashboards, and global leaderboards.",
      image: typingMasterLogo,
      tags: [
        "Next.js 15",
        "TypeScript",
        "MongoDB",
        "Mongoose",
        "Auth.js",
        "Tailwind CSS",
        "SCSS",
        "Zod",
      ],
      github:
        "https://github.com/pankajbaria712/Learn-and-Practice-Typing-Platform",
      webapp:
        "https://learn-and-practice-typing-platform-seven.vercel.app/",
    },
    {
      id: 5,
      title: "macOS Portfolio",
      description:
        "An interactive macOS-inspired personal portfolio showcasing my skills, projects, and professional journey.",
      image: macOsPortfolioLogo,
      tags: ["React", "Vite", "JavaScript"],
      github: "https://github.com/pankajbaria712/macos-portfolio",
      status: "In Progress",
    },
  ];  