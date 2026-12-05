export const profile = {
  name: 'Amit Meir Shoval',
  shortName: 'AMS',
  role: 'IT Infrastructure & DevOps Team Lead',
  email: 'shovalamitmeir@gmail.com',
  links: {
    github: 'https://github.com/amit0604',
    linkedin: 'https://www.linkedin.com/in/amit-meir-shoval-b78089451/',
  },
  availability: 'Open to infrastructure and air-gap conversations',
}

/** Signature skills for the hero — full inventory lives in Practice */
export const skillGroups = [
  {
    label: 'Speciality',
    items: 'Air-gapped systems · On-prem AI',
  },
  {
    label: 'Network',
    items: 'Cisco · Juniper · HPE · Check Point',
  },
  {
    label: 'Craft',
    items: 'Linux · Docker · Leadership',
  },
] as const

export const about = {
  lead: 'I design, deploy, and run secure air-gapped critical systems — networking, servers, virtualization, and containers — while staying hands-on from the first diagram to the last deploy.',
  story:
    'I lead an Infrastructure & DevOps team for closed networks. Outside work I build the software I wish existed: local LLMs, RAG, MCP, and private apps that keep your data yours. Away from the rack you will usually find me training BJJ, surfing, painting, or traveling.',
  networking: {
    strong: ['Cisco', 'Juniper', 'HPE'],
    experienced: ['Check Point'],
  },
  languages: ['English', 'Hebrew', 'Portuguese', 'Spanish'],
  beliefs: ['Security by design. Privacy by default.'],
}

export const practice = {
  title: 'Practice',
  lede: 'The client comes first. The human stays at the center. Every engagement is built as a full experience — not a ticket, not a silo, not a one-off fix.',
  analyze:
    'Analyze runs through every stage: listen hard, map constraints, pressure-test assumptions, and keep the solution honest as reality changes.',
  workflow: [
    {
      num: '01',
      title: 'Explore',
      body: 'Discover the real environment — people, risk, networks, and what “done” means when the system cannot fail loudly.',
    },
    {
      num: '02',
      title: 'Define',
      body: 'Shape the problem into clear boundaries: trust zones, ownership, success metrics, and what we refuse to compromise.',
    },
    {
      num: '03',
      title: 'Develop',
      body: 'Design and build the path — architecture, automation, hardening, and interfaces teams can actually operate.',
    },
    {
      num: '04',
      title: 'Supply',
      body: 'Deliver a complete experience: runbooks, handoff, training, and infrastructure that stays calm under pressure.',
    },
  ],
  tShape: {
    depthLabel: 'Depth',
    depthTitle: 'Where I go deep',
    depth: [
      {
        title: 'Air-gapped critical systems',
        body: 'Design, deploy, and operate infrastructure that must stay up with no public internet dependency.',
      },
      {
        title: 'Secure network architecture',
        body: 'Trust boundaries, segmentation, and vendor-strong networking across Cisco, Juniper, and HPE.',
      },
      {
        title: 'On-prem AI infrastructure',
        body: 'Local LLMs, RAG, and MCP patterns that keep data and inference inside the perimeter.',
      },
      {
        title: 'Hands-on DevOps leadership',
        body: 'Lead the team while still owning diagrams, pipelines, runbooks, and the last mile of delivery.',
      },
    ],
    breadthLabel: 'Breadth',
    breadth: [
      'Linux administration',
      'Windows server ops',
      'Cisco (strong)',
      'Juniper (strong)',
      'HPE (strong)',
      'Check Point',
      'Docker & containers',
      'Virtualization',
      'SNMP · Syslog · Flow',
      'Network monitoring',
      'Identity & LDAP / SSO',
      'Git · GitHub Actions',
      'Bash · PowerShell',
      'Python',
      'TypeScript · JavaScript',
      'React · Vite',
      'PostgreSQL',
      'Rust',
      'CI/CD pipelines',
      'Traefik · reverse proxies',
      'Cloudflare Tunnel',
      'Self-hosting',
      'Local LLMs · RAG · MCP',
      'Scripting & automation',
      'Runbooks & operations',
      'Team leadership',
      'Training & mentoring',
      'Cyber security fundamentals',
      'Closed-network product design',
      'Incident response mindset',
    ],
  },
}

export const projects = [
  {
    id: 'monicomm',
    name: 'Monicomm',
    problem: 'Technicians on closed networks needed live visibility and AI help without internet.',
    outcome: 'Local SNMP/syslog/flow collectors plus cited RAG chat — runtime stays fully offline.',
    summary:
      'AI network monitoring for air-gapped networks. Collects SNMP, syslog, flow, and packet data, then gives technicians local AI tools — no internet required at runtime.',
    stack: ['Python', 'TypeScript', 'React', 'PostgreSQL', 'Docker', 'LLM / RAG', 'MCP'],
    href: 'https://github.com/amit0604/monicomm',
  },
  {
    id: 'taskflow',
    name: 'Taskflow',
    problem: 'Ops work on restricted networks cannot lean on SaaS boards or cloud trackers.',
    outcome: 'A local-first task system with clear ownership, escalation, and audit-friendly history.',
    summary:
      'Task and ops workflows for closed networks. Built for teams that cannot lean on SaaS, with clear ownership and audit-friendly history.',
    stack: ['TypeScript', 'React', 'Node', 'PostgreSQL', 'Docker'],
    href: 'https://github.com/amit0604/Taskflow',
  },
  {
    id: 'expenser',
    name: 'Expenser',
    problem: 'A shared household needed a private answer to “where do we stand?” without float money bugs.',
    outcome: 'One import pipeline, integer minor units, and a home-server deploy behind Cloudflare Tunnel.',
    summary:
      'A private finance cockpit for a shared household. One import pipeline, integer money math, and a home-server deploy behind Cloudflare Tunnel.',
    stack: ['Rust', 'Axum', 'PostgreSQL', 'React', 'Vite', 'Docker'],
    href: 'https://github.com/amit0604/Expenser',
  },
  {
    id: 'punched',
    name: 'PUNCHED',
    problem: 'Shift coverage and attendance still lived in spreadsheets under pressure.',
    outcome: 'Fast punch-in/out flows with clean presence history ops teams can trust.',
    summary:
      'Attendance and shift-punch for teams where clocks and coverage still matter — fast flows, clean records, no spreadsheet chaos.',
    stack: ['TypeScript', 'React', 'PostgreSQL', 'Docker'],
    href: 'https://github.com/amit0604/PUNCHED',
  },
] as const

export const experience = [
  {
    title: 'IT Infrastructure & DevOps Team Lead',
    period: 'Jul 2025 – Present',
    body: 'Lead the team responsible for secure air-gapped critical systems, while staying hands-on from design through deployment and operations.',
  },
  {
    title: 'IT Infrastructure & DevOps Engineer',
    period: 'Jul 2024 – Jul 2025',
    body: 'Designed, deployed, and maintained secure air-gapped systems across networking, servers, virtualization, and containers.',
  },
]

export const education = [
  {
    title: 'Practical Engineer (MAHAT) — IT & Cyber Security',
    place: 'Kinneret Academic College',
    period: '2022 – 2024',
  },
  {
    title: 'High School Diploma — Computer Science (10-unit Honors)',
    place: 'Gymnasia Herzliya',
    period: '2016 – 2022',
  },
]
