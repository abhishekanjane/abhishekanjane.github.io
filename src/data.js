// ✏️ Edit everything about your portfolio here
export const profile = {
  name: 'Abhishek Anjane',
  role: 'Full-Stack Developer',
  email: 'abhishekgurjar032@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abhishek-gurjar-566726220',
  linkedinLabel: '/in/abhishek-gurjar',
  github: 'https://github.com/abhishekanjane',
  leetcode: 'https://leetcode.com/u/anjaneabhishek2511/',
  leetcodeLabel: '/u/anjaneabhishek2511',
  location: 'Indore, India',
  photo: 'photo.jpg', // file lives in /public
  tagline: 'MERN · React Native · Shipping SaaS to production',
  overview: 'Full stack developer (MERN) with 2+ years of experience turning complex business processes into scalable software. I work on low-code platform features, workflow automation and ERP modules, from backend logic to React and React Native interfaces.',
}

export const stats = [
  ['2+', 'Years of experience'],
  ['2', 'Products owned'],
  ['1', 'Mobile app delivered'],
  ['4', 'Engineers mentored/led'],
  ['AI×Dev', 'Ship with AI-assisted workflows'],
]

export const projects = [
  {
    letter: 'A', role: 'Lead Developer', title: 'Adaptix — Multi-Tenant No-Code Form & Workflow Platform',
    desc: 'A low-code SaaS platform where 10+ clients build forms, CRMs, workflows and dashboards with drag and drop — with strict tenant isolation, JWT auth and role-based access on every request.',
    chips: ['Forms', 'CRMs', 'Workflows', 'Dashboards', 'Ticketing', 'RBAC'],
    features: [
      ['Multi-tenant', 'Built core modules serving 10+ clients with tenant isolation (clientId + instanceId), JWT auth and RBAC.'],
      ['Form builder', 'Drag-and-drop builder with validation, formula fields and conditional logic.'],
      ['Components', 'Engineered 30+ reusable components — inputs, charts, Kanban and Gantt.'],
      ['Data grid', 'Editable AG Grid where each row is a form record; ~75% faster list loads with server-side pagination and indexing.'],
      ['Automation', 'Plugin-based engine for form-submit actions with cross-form data propagation and AND/OR conditions.'],
      ['Ticketing', 'Lifecycle statuses, rework tracking, @mentions, real-time Socket.IO and scheduled email notifications.'],
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'AG Grid', 'Nx Monorepo', 'JWT / RBAC'],
  },
  {
    letter: 'A', role: 'Lead Developer', title: 'Adaptix Mobile — React Native App on Google Play',
    desc: 'The companion Android client for Adaptix: a React Native app that brings schema-driven forms, ticketing and dashboards to mobile, with the same multi-tenant security model, RBAC and real-time sync as the web platform.',
    features: [
      ['Architecture', 'Architected and shipped the entire React Native app from scratch, taking it from design to production release on Google Play.'],
      ['Schema-driven UI', 'Built a dynamic renderer that turns server-defined form schemas into native screens, reusing existing REST APIs with no backend duplication.'],
      ['Security', 'Kept JWT authentication, role-based access control and tenant isolation consistent with the web platform on every API call.'],
      ['Real-time', 'Real-time sync of tickets and records across web and mobile over Socket.IO, with in-app notifications.'],
      ['Ticketing', 'Raise, track and update tickets on the go, with email updates on every progress step.'],
      ['Dashboards', 'Dashboards, forms and records available on the go, rendered natively from the same tenant-scoped data.'],
    ],
    tags: ['React Native', 'TypeScript', 'Socket.IO', 'Google Play', 'Node.js', 'REST APIs', 'JWT / RBAC', 'Schema-driven UI', 'Multi-tenant'],
  },
  {
    letter: 'P', role: 'Lead Developer', title: 'Portfolio Tracker — Multi-Account Stock Portfolio Platform',
    desc: 'A consolidated portfolio platform for institutions and families that unifies holdings, P&L and brokerage across multiple broking and demat accounts, with live valuation and reporting on exactly where and how much is invested.',
    chips: ['Holdings', 'P&L', 'Brokerage', 'Watchlist', 'Allocation', 'MIS Reports'],
    features: [
      ['Multi-account', 'Consolidates holdings, P&L and brokerage across multiple demat accounts under a single login.'],
      ['Dashboard', 'KPI dashboard with watchlist, top gainers and losers, and allocation charts.'],
      ['Holdings', 'Pivot-enabled AG Grid holdings table for analysing positions across accounts.'],
      ['Live pricing', 'LTP price feed driving live CMP and unrealised P&L calculations.'],
      ['Trade import', 'Bulk Excel trade import with a preview step before data is committed.'],
      ['Reporting', 'MIS reports showing where and how much capital is invested, per account and consolidated.'],
    ],
    tags: ['React', 'TypeScript', 'Express', 'MongoDB', 'AG Grid', 'REST APIs', 'Excel Import', 'Live Price Feed'],
  },
]

export const skills = [
  { group: 'Frontend & mobile', items: ['Next.js 14', 'React 18', 'React Native', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'Tailwind CSS', 'SASS / CSS3', 'Material UI', 'Bootstrap', 'AG Grid', 'Redux Toolkit', 'Zustand + Immer', 'TanStack Query', 'TanStack Table', 'React Flow', 'Framer Motion', 'Radix UI', 'Recharts', 'Vite', 'Storybook', 'REST & GraphQL'] },
  { group: 'AI tooling', ai: true, items: ['Claude / Claude Code', 'OpenAI API', 'GitHub Copilot', 'Cursor', 'LangChain', 'Vercel AI SDK', 'Prompt Engineering'] },
  { group: 'Backend & services', items: ['Node.js', 'Express.js', 'MongoDB', 'Aggregation Pipeline', 'Socket.IO', 'JWT Auth', 'RBAC', 'Python', 'Flask', 'uWSGI', 'Docker', 'Sentry'] },
  { group: 'Languages, tooling & leadership', items: ['C', 'C++', 'Nx Monorepo', 'Turborepo', 'pnpm workspaces', 'Jenkins', 'Git', 'GitHub', 'Postman', 'Code Reviews', 'Sprint Planning'] },
]

export const experience = [
  {
    when: ['Oct 2024 —', 'Present'], title: 'Full-Stack Developer & Lead Developer', org: 'Techwave IT Solutions · Indore',
    points: ['Lead development of Adaptix, a multi-tenant low-code SaaS serving 10+ clients, with tenant isolation, JWT auth and RBAC', 'Engineered 30+ reusable components — inputs, charts, Kanban, Gantt — with validation, formula fields and conditional logic', 'Built an editable AG Grid DataGrid and cut list-page load time by ~75% with server-side pagination and MongoDB indexing', 'Designed a plugin-based automation engine with cross-form data propagation and AND/OR conditions', 'Architected ticket management with @mentions, real-time Socket.IO and scheduled email notifications'],
  },
]

export const education = [
  { when: '2020 — 2024', title: 'B.Tech, Information Technology', org: 'LNCT Group of Colleges, Bhopal', score: 'CGPA 8.15 / 10' },
  { when: '2020', title: 'Class XII — Science (PCM)', org: 'Holy Faith Higher Secondary School, Harda (MP)', score: '83.2%' },
  { when: '2018', title: 'Class X', org: 'Holy Faith Higher Secondary School, Harda (MP)', score: '89.4%' },
]
