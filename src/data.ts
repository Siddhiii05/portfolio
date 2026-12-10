// Single source of truth. All content is taken from the resume — edit here only.
export const links = {
  github: 'https://github.com/Siddhiii05',
  linkedin: 'https://linkedin.com/in/siddhi-bobade/',
  leetcode: '' as string, // add your LeetCode URL to show it in "Coding Profiles"
  email: 'mailto:siddhi.bobade05@gmail.com',
  resume: '/resume.pdf',
}
export const nav = ['About','Learning','Projects','Skills','Philosophy','Education','Contact']
export const projects = [
  { title:'DineSync', kind:'Full-stack reservation platform',
    problem:'Booking a table usually means calls or fragmented listings. DineSync lets diners explore restaurants and cuisines and reserve online, while owners and admins manage the other side.',
    points:['JWT authentication with role-based access control for 3 roles: customers, restaurant owners and administrators.','RESTful APIs in Node.js and Express.js for listings, user accounts and table reservations, backed by MongoDB.','Role-specific dashboards: owners manage bookings; administrators review restaurant registrations and reservations.'],
    arch:['React.js client','Express REST API','JWT + RBAC','MongoDB'],
    stack:['React.js','Node.js','Express.js','MongoDB','JWT'],
    repo:'https://github.com/Siddhiii05/DineSync', live:'https://dine-sync-musi.vercel.app/' },
  { title:'CineGenie', kind:'Movie recommendation system',
    problem:'Finding something to watch is hard. CineGenie helps users discover movies based on their preferences and favourite genres.',
    points:['Integrated the TMDB API to fetch movie information, trending titles and detail pages.','React.js frontend and Node.js backend communicating over an API layer.','PostgreSQL for movie-related data and database operations.'],
    arch:['React.js client','Node.js / Express API','TMDB API','PostgreSQL'],
    stack:['React.js','Node.js','Express.js','PostgreSQL','TMDB API'],
    repo:'https://github.com/Siddhiii05/CineGenie', live:'https://cine-genie-beta.vercel.app/' },
]
export const skills = [
  ['Frontend',['HTML','CSS','JavaScript','React.js','Redux','Bootstrap']],
  ['Backend',['Node.js','Express.js','Python','C/C++']],
  ['Databases',['MongoDB','PostgreSQL','MySQL','MongoDB Atlas']],
  ['AI / ML',['Generative AI','Agentic AI','LLMs','Prompt Engineering']],
  ['Tools & DevOps',['Git','GitHub','Docker','npm','Cloudinary','VS Code']],
  ['Deployment',['Render','Vercel']],
] as const
export const certs = [
  ['Full Stack Web Development','Udemy','Front-end and back-end web development technologies.'],
  ['Generative and Agentic AI with Python','Udemy','Generative AI and agent-based AI concepts using Python.'],
  ['Python Programming','Udemy','Fundamentals, object-oriented programming and data handling.'],
  ['Robotic Process Automation (RPA)','UiPath Academy','UiPath and robotic process automation concepts.'],
]
export const education = [
  ['B.Sc. in Information Technology','S.M. Shetty College of Science, Commerce and Management Studies','2023 – 2026','Mumbai, Maharashtra'],
  ['Higher Secondary Certificate (Science)','V.G. Vaze College of Science, Arts and Commerce','2021 – 2023','Mumbai, Maharashtra'],
  ['Secondary School Certificate','St. Francis Xavier’s High School','2015 – 2021','Mumbai, Maharashtra'],
]
export const principles = [
  ['Strong fundamentals','Logical problem-solving first; frameworks second.'],
  ['Clean code','Readable, well-named code that the next person can follow.'],
  ['Maintainability','Clear API boundaries and role-aware structure over quick hacks.'],
  ['Scalability','Designing data models and services with growth in mind.'],
  ['Continuous learning','Learning by building, and by understanding how applications work.'],
]
