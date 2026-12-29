// Your details, taken from your GitHub profile. Empty values are hidden.

export const profile = {
  email: 'cabralmarisher@gmail.com',
  github: 'https://github.com/MarisherCabral',
  githubUser: '', // set to 'MarisherCabral' to also list recent repos
  linkedin: 'https://www.linkedin.com/in/marisher-cabral/',
  instagram: 'https://www.instagram.com/sh3r_dev/',
  resume: '', // put resume.pdf in /public, then write '/resume.pdf'
  formEndpoint: '', // if empty, the form opens an email draft
  availability: '',
}

const repo = (name) => `https://github.com/MarisherCabral/${name}`
const screens = (name, count) => Array.from({ length: count }, (_, i) => `/projects/${name}-${i + 1}.webp`)
const project = (slug, title, category, image, summary, stack, more = {}) => ({
  slug, title, category, image: `/projects/${image}`, summary, stack,
  featured: false, demo: '', github: '', images: [`/projects/${image}`], ...more,
})

const list = [
  project('affordaflow', 'AffordaFlow', 'Full-stack', 'affordaflow.svg',
    'My capstone: a secure diagnostic appointment and laboratory management system for AffordaLabs Diagnostic Plus, covering appointments, patient records, lab workflows, QR check-ins, queues and results.',
    ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap'], { featured: true, problem: "Appointments, patient records, lab work, queues and results are hard to coordinate when handled separately.", solution: "One secure web system that follows a patient from booking to results.", features: ["Appointment booking", "QR-based check-in", "Queue management", "Patient records", "Result management"] }),
  project('routiva', 'Routiva', 'Full-stack', 'routiva.webp',
    'A community-powered mobility platform that helps commuters in Angeles City discover routes, estimate fares and share updates.',
    ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'PostGIS', 'Prisma'], { github: repo('routiva'), problem: "Knowing which jeepney to ride, what to pay and what has changed on the road usually means asking around.", solution: "One place for local routes and fare estimates, kept up to date with community reports.", features: ["Route discovery", "Fare estimates", "Community updates", "3D map"], images: ['/projects/routiva.webp', '/projects/routiva-2.webp'] }),
  project('agapaygo', 'AgapayGo', 'Frontend', 'agapaygo.webp',
    'An offline-first emergency and healthcare app with first-aid guides, emergency resources and preparedness information.',
    ['React', 'TypeScript', 'PWA', 'Tailwind CSS'], { github: repo('AgapayGo'), problem: "In an emergency, people may have no internet signal right when they need first-aid information.", solution: "An installable app that keeps first-aid and preparedness guides available offline.", features: ["First-aid guides", "Emergency screen", "Nearby healthcare list", "Preparedness checklists"], images: screens('agapaygo-laptop', 5) }),
  project('fleur-de-luxe', 'Fleur de Luxe', 'Full-stack', 'fleur.svg',
    'A flower shop web app for online orders, customer purchases and seller operations.',
    ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'], { github: repo('Fleur-de-Luxe'), problem: "A flower shop needs to take orders online and keep track of them.", solution: "A web store where customers order and the seller manages operations.", features: ["Online ordering", "Customer purchases", "Seller tools"] }),
  project('cinebook', 'CineBook', 'Full-stack', 'cinebook.webp',
    'A cinema booking app with movie listings, interactive seat selection, booking management and a REST API.',
    ['MongoDB', 'Express.js', 'Vue.js', 'Node.js'], { github: repo('CineBook'), problem: "Buying tickets at the counter means queueing and not knowing which seats are left.", solution: "Online booking where moviegoers pick a showtime and seat ahead of time.", features: ["Movie listings", "Seat selection", "Booking management", "REST API"], images: ['/projects/cinebook.webp', '/projects/cinebook-2.webp', '/projects/cinebook-3.webp'] }),
  project('lingkodhub', 'LingkodHub', 'Full-stack', 'lingkodhub.webp',
    'A digital barangay service platform for document requests, appointments, resident management and request tracking.',
    ['Angular', 'Node.js', 'Express.js', 'MongoDB'], { github: repo('lingkodhub-system'), problem: "Barangay requests often mean repeat visits and long lines, with little way to check progress.", solution: "An online portal to request documents, book appointments and track status.", features: ["Document requests", "Appointment scheduling", "Resident management", "Request tracking"], images: ['/projects/lingkodhub.webp', '/projects/lingkodhub-2.webp', '/projects/lingkodhub-3.webp'] }),
]

// Phone screenshots, in the same order as each project's laptop images
const phoneScreens = {
  agapaygo: screens('agapaygo', 5),
  routiva: screens('routiva-mobile', 2),
  cinebook: screens('cinebook-mobile', 3),
  lingkodhub: screens('lingkodhub-mobile', 3),
}
export const projects = list.map((p) => ({ ...p, mobile: phoneScreens[p.slug] ?? p.images }))

export const skills = {
  Frontend: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Angular', 'Tailwind CSS', 'Bootstrap'],
  Backend: ['Node.js', 'Express.js', 'PHP', 'Laravel'],
  Database: ['MySQL', 'MongoDB'],
  'Mobile Development': ['Flutter', 'Dart'],
  'Design & Development Tools': ['Figma', 'Git', 'GitHub', 'VS Code', 'Postman'],
}
export const additionalSkills = ['REST API integration', 'Responsive web design', 'Debugging', 'Basic SEO', 'Accessibility principles']

export const strengths = [
  ['Frontend Development', 'Building responsive, accessible, and intuitive interfaces that create better user experiences.'],
  ['Backend Development', 'Developing application functionality, server-side logic, and integrations that support real-world requirements.'],
  ['Database Management', 'Working with relational and NoSQL databases to organize, manage, and retrieve application data.'],
  ['UI/UX Awareness', 'Understanding user needs and translating design concepts into practical, user-friendly interfaces.'],
  ['Problem-Solving', 'Breaking down complex requirements, troubleshooting issues, and finding practical solutions.'],
  ['Continuous Learning', 'Adapting to new technologies, improving development practices, and continuously expanding my technical knowledge.'],
]

export const experience = [
  ['The Remote Group — Web Development Intern', 'Contributed to website development and improvement tasks, explored UI/UX implementation, and gained exposure to SEO practices and cross-functional collaboration.'],
  ['AffordaLabs — Freelance Web Developer', 'Contributed to the development of administrative interfaces and patient portal functionality, gaining practical experience in building digital solutions for business operations.'],
]

export const process = [
  ['Understand', 'Identify the problem, requirements, and intended users.'],
  ['Plan', 'Define the features, workflows, and technical approach.'],
  ['Design', 'Create clear, intuitive, and responsive user interfaces.'],
  ['Develop', 'Build functional solutions using appropriate technologies.'],
  ['Test & Improve', 'Identify issues, refine functionality, and improve the overall experience.'],
  ['Deliver', 'Prepare the solution for deployment and continued improvement.'],
]

export const certifications = [] // 'Course, issuer, year'

export const marquee = ['Code meets creativity', 'Ideas into web apps', 'Explore, design, build, ship']
