import { profile } from '../../data/profile.js'

export const portfolioKnowledge = {
  name: profile.name,
  title: 'Python Full Stack Developer | Software Engineer',
  summary:
    'Software Engineer with 4 years of experience building backend applications and REST APIs, while expanding into full-stack development using Python, Django, Django REST Framework, PostgreSQL and React.js.',
  currentCompany: profile.company,
  technicalSkills: {
    backend: ['Python', 'Django', 'Django REST Framework', 'REST API development'],
    frontend: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Material UI'],
    database: ['PostgreSQL', 'Redis'],
    toolsAndDevOps: ['Git', 'GitHub', 'GitHub Actions', 'Docker'],
    cloud: ['Microsoft Azure', 'AWS'],
  },
  professionalExperience: [
    'Software Engineer at Balfour Beatty from January 2024 to present.',
    'Developing and maintaining REST APIs using Python, Django and Django REST Framework.',
    'Implementing business logic, database operations, authentication and role-based access control.',
    'Working with PostgreSQL and optimizing database queries for application performance.',
    'Since January 2026, expanding into full-stack development with interactive and reusable React.js interfaces.',
    'Integrating frontend components with backend APIs and developing end-to-end application features.',
    'Collaborating with the engineering team using Git, GitHub and GitHub Actions.',
    'Trainee Software Engineer at Balfour Beatty from 2023 to December 2023, focused on backend development.',
    'Developed REST APIs and backend business logic, PostgreSQL operations, authentication and role-based access control.',
    'Gained practical experience in backend application development and API integration.',
  ],
  projects: [
    {
      name: 'Project and Resource Management System',
      details:
        'Project management, task management, resource allocation, timesheet tracking, user roles and permissions, and automated Excel reports.',
      status: 'Concept marked as in development; no repository or live demo link has been provided.',
    },
    {
      name: 'SaaS CRM and Sales Management System',
      details:
        'Customer and lead management, sales pipeline, follow-up management, analytics dashboard and role-based access.',
      status: 'Concept marked as in development; no repository or live demo link has been provided.',
    },
    {
      name: 'AI-Powered Job Portal',
      details:
        'Job postings, candidate applications, resume uploads, job search and filtering, and AI-based resume matching.',
      status: 'Concept marked as in development; no repository or live demo link has been provided.',
    },
  ],
  education: [
    'BCA — PES Institute of Advanced Management Studies.',
    'MCA — Vignan University.',
  ],
  careerInterests: [
    'Python Backend Developer opportunities.',
    'Python Full-Stack Developer opportunities.',
  ],
  contact: {
    email: profile.email,
    githubUrl: profile.githubUrl,
    linkedinUrl: profile.linkedinUrl,
    location: profile.location,
    note: 'GitHub and LinkedIn profile links are included in src/data/profile.js.',
  },
  responseInstructions:
    'Answer only questions about Shweetha’s professional profile, skills, experience, projects, education, career interests, or contact details. Keep answers concise and professional. Do not invent achievements, certifications, work details, skills, links, or project completion status. If requested information is not present, say it is unavailable and direct the visitor to contact Shweetha. Politely redirect unrelated questions to the portfolio.',
}

const unavailable =
  'I don’t have confirmed information about that in Shweetha’s profile. Please contact Shweetha through the Contact section for more details.'

export function getMockAnswer(question) {
  const query = question.toLowerCase()

  if (/\b(contact|email|reach|linkedin|github|location)\b/.test(query)) {
    return `Shweetha is based in ${portfolioKnowledge.contact.location}. Her email is ${portfolioKnowledge.contact.email}. Her GitHub profile is ${portfolioKnowledge.contact.githubUrl} and her LinkedIn profile is ${portfolioKnowledge.contact.linkedinUrl}.`
  }

  if (/\b(education|degree|bca|mca|university|studied)\b/.test(query)) {
    return `Shweetha completed a BCA at PES Institute of Advanced Management Studies and an MCA at Vignan University.`
  }

  if (/\b(skill|skills|technology|technologies|tech stack|stack|know|python|django|react|javascript|postgresql|redis|docker|azure|aws)\b/.test(query)) {
    return `Her core skills include Python, Django, Django REST Framework, REST API development, React.js, JavaScript and PostgreSQL. Her broader toolkit also includes HTML5, CSS3, Material UI, Redis, Git, GitHub, GitHub Actions, Docker, Microsoft Azure and AWS.`
  }

  if (/\b(project|projects|developed|management system|crm|job portal)\b/.test(query)) {
    return `Her portfolio currently lists three concepts marked in development: a Project and Resource Management System (including task/resource planning, timesheets and Excel reports), a SaaS CRM and Sales Management System, and an AI-Powered Job Portal. No repository or live-demo URLs have been provided.`
  }

  if (/\b(experience|work|company|balfour|responsibilit|role)\b/.test(query)) {
    return `Shweetha has worked at ${portfolioKnowledge.currentCompany} as a Trainee Software Engineer from 2023 to December 2023 and as a Software Engineer from January 2024 to present. Since January 2026, she has expanded into full-stack development with React.js, while continuing to work with Python, Django REST Framework, PostgreSQL, authentication and API integration.`
  }

  if (/\b(career|opportunit|looking|objective|interested)\b/.test(query)) {
    return `Shweetha is interested in Python Django Backend Developer and Python Full-Stack Developer opportunities.`
  }

  if (/\b(about|who|tell me|summary|professional|introduce)\b/.test(query)) {
    return portfolioKnowledge.summary
  }

  if (/\b(certifications?|certified|awards?|achievements?|salary|age)\b/.test(query)) {
    return unavailable
  }

  return 'I can help with questions about Shweetha’s professional experience, skills, projects, education, career interests, or contact details. I don’t have confirmed information outside her profile; please contact Shweetha through the Contact section for anything else.'
}
