// Static demo content. Visible TEXT lives in src/i18n/locales/*.json (English, Hindi, Marathi).
// This file only holds ids, icons, colours and numbers. Replace with real data or API calls later.

export const SERVICES = [
  { id: 'electrical', icon: 'bolt' },
  { id: 'cable', icon: 'cable' },
  { id: 'panel', icon: 'panel' },
  { id: 'pipeline', icon: 'pipe' },
  { id: 'air', icon: 'air' },
  { id: 'stp', icon: 'drop' },
  { id: 'amc', icon: 'wrench' },
]

export const STATS = [
  { id: 'years', value: '12+' },
  { id: 'projects', value: '150+' },
  { id: 'workers', value: '60+' },
  { id: 'clients', value: '40+' },
]

export const POINTS = ['skilled', 'quality', 'timely', 'rates']

export const HERO = [
  { id: 1, from: '#0b1f4d', to: '#1e6fff' },
  { id: 2, from: '#071433', to: '#2a7fff' },
  { id: 3, from: '#0a2a6b', to: '#27a8ff' },
]

export const PROJECTS = [
  { id: 1, year: '2025', from: '#0b1f4d', to: '#2a7fff' },
  { id: 2, year: '2025', from: '#0a2a6b', to: '#27a8ff' },
  { id: 3, year: '2024', from: '#071433', to: '#1e6fff' },
  { id: 4, year: '2024', from: '#0b3b8c', to: '#4cc9ff' },
  { id: 5, year: '2024', from: '#0b1f4d', to: '#3b8bff' },
  { id: 6, year: '2023', from: '#0a2a6b', to: '#1e6fff' },
]

export const TESTIMONIALS = [{ id: 1 }, { id: 2 }, { id: 3 }]

export const BLOGS = [
  { id: 1, date: '2026-11-12', read: 4, from: '#0b1f4d', to: '#1e6fff' },
  { id: 2, date: '2026-10-28', read: 5, from: '#0a2a6b', to: '#27a8ff' },
  { id: 3, date: '2026-10-09', read: 3, from: '#071433', to: '#2a7fff' },
]

export const VIDEOS = [
  { id: 1, length: '2:14', from: '#0b1f4d', to: '#1e6fff' },
  { id: 2, length: '3:05', from: '#0a2a6b', to: '#27a8ff' },
  { id: 3, length: '1:48', from: '#071433', to: '#2a7fff' },
]

// ---------- Admin demo data (names, sites and clients are data, so they stay as entered) ----------
export const ENQUIRIES = [
  { id: 1, name: 'Mahesh Shinde', phone: '9876500011', need: 'Cable laying for new shed', date: '2026-12-10', status: 'New' },
  { id: 2, name: 'Pooja Kulkarni', phone: '9876500022', need: 'STP installation quote', date: '2026-12-09', status: 'Called' },
  { id: 3, name: 'Vikas Jadhav', phone: '9876500033', need: 'MCC panel erection', date: '2026-12-07', status: 'Quote Sent' },
  { id: 4, name: 'Neha Pawar', phone: '9876500044', need: 'Air pipeline for packing line', date: '2026-12-04', status: 'Won' },
  { id: 5, name: 'Sagar More', phone: '9876500055', need: 'Rewiring of old unit', date: '2026-12-01', status: 'Lost' },
]
export const ENQUIRY_STATUSES = ['New', 'Called', 'Quote Sent', 'Won', 'Lost']

export const ADMIN_PROJECTS = [
  { id: 1, site: 'Auto Parts Plant, Kolhapur', work: 'Cable Laying', start: '2026-11-02', deadline: '2026-12-30', status: 'Running', progress: 65 },
  { id: 2, site: 'Sugar Mill Utility Upgrade', work: 'Pipeline Fabrication', start: '2026-10-12', deadline: '2026-12-20', status: 'Running', progress: 85 },
  { id: 3, site: 'Pharma Unit, Pune', work: 'Air Pipeline', start: '2026-12-15', deadline: '2027-02-10', status: 'Pending', progress: 0 },
  { id: 4, site: 'Food Processing STP', work: 'STP Installation', start: '2026-08-01', deadline: '2026-11-30', status: 'Completed', progress: 100 },
]
export const PROJECT_STATUSES = ['Pending', 'Running', 'Completed']

export const WORKERS = [
  { id: 1, name: 'Ramesh Kamble', role: 'Electrician', site: 'Auto Parts Plant', present: true },
  { id: 2, name: 'Sanjay Mane', role: 'Cable Helper', site: 'Auto Parts Plant', present: true },
  { id: 3, name: 'Dinesh Gaikwad', role: 'Welder', site: 'Sugar Mill', present: false },
  { id: 4, name: 'Prakash Salunkhe', role: 'Fitter', site: 'Sugar Mill', present: true },
  { id: 5, name: 'Santosh Patil', role: 'Supervisor', site: 'Auto Parts Plant', present: true },
  { id: 6, name: 'Akash Shelar', role: 'Helper', site: 'Sugar Mill', present: false },
]

export const PAYMENTS = [
  { id: 1, client: 'Auto Parts Plant', total: 450000, received: 250000 },
  { id: 2, client: 'Sugar Mill', total: 620000, received: 500000 },
  { id: 3, client: 'Food Processing', total: 380000, received: 380000 },
  { id: 4, client: 'Pharma Unit', total: 290000, received: 0 },
]

export const QUOTE_ITEMS = [
  { id: 1, desc: '3.5 core 185 sqmm cable laying (per metre)', qty: 250, rate: 420 },
  { id: 2, desc: 'Cable tray with accessories (per metre)', qty: 120, rate: 650 },
  { id: 3, desc: 'Termination and testing (per set)', qty: 8, rate: 3500 },
]

export const GALLERY = [
  { id: 1, title: 'Panel room', from: '#0b1f4d', to: '#1e6fff' },
  { id: 2, title: 'Cable trench', from: '#0a2a6b', to: '#27a8ff' },
  { id: 3, title: 'STP tank', from: '#071433', to: '#2a7fff' },
]

// "Our Work" gallery. Photos live in public/work/ (work-1.webp ...). w/h keep the masonry layout from jumping while photos load.
// Titles and details are in src/i18n/locales/*.json under "work", and the client can edit them in the admin.
export const WORK = [
  { id: 1, img: '/work/work-1.webp', w: 382, h: 510 },
  { id: 2, img: '/work/work-2.webp', w: 680, h: 307 },
  { id: 3, img: '/work/work-3.webp', w: 680, h: 307 },
  { id: 4, img: '/work/work-4.webp', w: 680, h: 510 },
  { id: 5, img: '/work/work-5.webp', w: 382, h: 510 },
  { id: 6, img: '/work/work-6.webp', w: 680, h: 510 },
  { id: 7, img: '/work/work-7.webp', w: 680, h: 510 },
  { id: 8, img: '/work/work-8.webp', w: 680, h: 510 },
  { id: 9, img: '/work/work-9.webp', w: 382, h: 510 },
  { id: 10, img: '/work/work-10.webp', w: 382, h: 510 },
]
