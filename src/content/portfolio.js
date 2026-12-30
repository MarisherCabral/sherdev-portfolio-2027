// Your details, taken from your GitHub profile. Empty values are hidden.

export const profile = {
  email: 'cabralmarisher@gmail.com',
  github: 'https://github.com/MarisherCabral',
  githubUser: '', // set to 'MarisherCabral' to also list recent repos
  linkedin: 'https://www.linkedin.com/in/marisher-cabral/',
  instagram: 'https://www.instagram.com/sh3r_dev/',
  resume: '/resume.pdf',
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
  project('clariflow', 'ClariFlow', 'Full-stack', 'clariflow.webp',
    'An AI-powered document intelligence platform that automates document classification, OCR, data extraction and validation, turning business documents into searchable records with human review. Know More. Sort Less.',
    ['Next.js', 'NestJS', 'PostgreSQL', 'Prisma', 'FastAPI', 'PyMuPDF', 'Tesseract', 'Ollama'],
    { github: repo('ClariFlow'),
      problem: 'Invoices, receipts and purchase orders are slow to sort and type in by hand, and hard to search afterwards.',
      solution: 'OCR and a local AI model read and classify each document, then a person checks the result. AI output is stored separately from approved data.',
      features: ['PDF and image upload, text extraction and OCR', 'Classification and data extraction with a local AI model (Ollama)', 'Human review before data is approved', 'Rule-based confidence, validation and duplicate warnings', 'Four roles, notifications, audit log, reports and CSV export'] }),
  project('affordaflow', 'AffordaFlow', 'Full-stack', 'affordaflow.svg',
    'My capstone: a secure diagnostic appointment and laboratory management system for AffordaLabs Diagnostic Plus, covering appointments, patient records, lab workflows, QR check-ins, queues and results.',
    ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap'], { featured: true, problem: "Appointments, patient records, lab work, queues and results are hard to coordinate when handled separately.", solution: "One secure web system that follows a patient from booking to results.", features: ["Appointment booking", "QR-based check-in", "Queue management", "Patient records", "Result management"] }),
  project('routiva', 'Routiva', 'Full-stack', 'routiva.webp',
    'A community-powered mobility platform that helps commuters in Angeles City discover routes, estimate fares and share updates.',
    ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'PostGIS', 'Prisma'], { github: repo('routiva'), problem: "Knowing which jeepney to ride, what to pay and what has changed on the road usually means asking around.", solution: "One place for local routes and fare estimates, kept up to date with community reports.", features: ["Route discovery", "Fare estimates", "Community updates", "3D map"], images: ['/projects/routiva.webp', '/projects/routiva-2.webp'] }),
  project('agapaygo', 'AgapayGo', 'Frontend', 'agapaygo.webp',
    'An offline-first emergency and healthcare app with first-aid guides, emergency resources and preparedness information.',
    ['React', 'TypeScript', 'PWA', 'Tailwind CSS'], { github: repo('AgapayGo'), problem: "In an emergency, people may have no internet signal right when they need first-aid information.", solution: "An installable app that keeps first-aid and preparedness guides available offline.", features: ["First-aid guides", "Emergency screen", "Nearby healthcare list", "Preparedness checklists"], images: screens('agapaygo-laptop', 8) }),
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
  clariflow: ['/projects/clariflow-mobile.webp'],
  agapaygo: screens('agapaygo', 8),
  routiva: screens('routiva-mobile', 2),
  cinebook: screens('cinebook-mobile', 3),
  lingkodhub: screens('lingkodhub-mobile', 3),
}
// How each project works, and what is worth noticing about it
const details = {
  "clariflow": {
    how: [["Upload", "A PDF or image of an invoice, receipt or purchase order is added."], ["Read", "Text is extracted, with OCR for scans and photos."], ["Understand", "A local AI model classifies the document and pulls out its data."], ["Check", "Rules score confidence, validate fields and warn about duplicates."], ["Approve", "A person reviews the result, then it can be searched, reported or exported."]],
    wins: ["AI runs on a local model through Ollama", "AI output is kept separate from human-approved data", "Three services: Next.js web, NestJS API and a FastAPI processor", "Four user roles with an audit log"],
  },
  "affordaflow": {
    how: [["Book", "A patient appointment is scheduled."], ["Check in", "The patient checks in with a QR code."], ["Queue", "Staff manage the waiting line."], ["Process", "Laboratory work is tracked against the patient record."], ["Release", "Results are managed in the same system."]],
    wins: ["Capstone project built for AffordaLabs Diagnostic Plus", "Covers the whole visit, from booking to results", "Built with Laravel and MySQL"],
  },
  "routiva": {
    how: [["Search", "A commuter enters where they are and where they are going."], ["Compare", "Routiva shows routes and an estimated fare."], ["Explore", "The route and places can be viewed on an interactive map."], ["Report", "Commuters share flooding, closures, traffic and terminal changes."]],
    wins: ["Solves a local problem: commuting in Angeles City", "Maps and location data with PostGIS", "Saved trips and offline support", "In active development as an Angeles City pilot"],
  },
  "agapaygo": {
    how: [["Open", "Choose a guide, or go straight to the emergency screen."], ["Find", "Search first-aid guides such as choking or CPR."], ["Follow", "Pick the age group and follow the numbered steps."], ["Prepare", "Save facilities and work through preparedness checklists."]],
    wins: ["43 first-aid guides included in the app", "Designed to keep working with a weak or missing connection", "Text size and light or dark appearance settings", "Guides are clearly marked as drafts awaiting medical review"],
  },
  "fleur-de-luxe": {
    how: [["Browse", "Customers look through the flower menu."], ["Order", "Items go to the cart and through checkout."], ["Manage", "The seller handles orders and operations."]],
    wins: ["Separate customer and seller sides", "Built with plain PHP and MySQL, without a framework"],
  },
  "cinebook": {
    how: [["Browse", "Users see Now Showing and Coming Soon movies."], ["Pick", "They choose a showtime and seats on a visual map."], ["Pay", "They review the summary and confirm."], ["Manage", "Admins maintain movies, showtimes and seat availability."]],
    wins: ["Separate user and admin interfaces", "Visual seat map showing available and booked seats", "REST API with booking history"],
  },
  "lingkodhub": {
    how: [["Register", "A resident creates an account."], ["Request", "They ask for a document or book an appointment."], ["Review", "An admin approves or rejects it."], ["Track", "The resident follows the status on their dashboard."]],
    wins: ["Role-based access for admins and residents", "Pending, approved and rejected status tracking", "Availability calendar for appointments"],
  },
}

export const projects = list.map((p) => ({ ...p, ...details[p.slug], mobile: phoneScreens[p.slug] ?? p.images }))

export const skills = {
  Frontend: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Angular', 'Next.js', 'Tailwind CSS', 'Bootstrap'],
  Backend: ['Node.js', 'Express.js', 'NestJS', 'Python', 'FastAPI', 'PHP', 'Laravel'],
  Database: ['MySQL', 'MongoDB', 'PostgreSQL', 'Prisma'],
  'AI & Document Processing': ['Ollama', 'Tesseract OCR', 'PyMuPDF'],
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
