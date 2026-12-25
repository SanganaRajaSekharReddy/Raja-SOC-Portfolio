import {
  certificates,
  education,
  events,
  experience,
  person,
  projects as rawProjects,
  skills as rawSkills,
} from '../violet/portfolioData.js';

const assetImports = import.meta.glob('../violet/assets/*.{webp,pdf}', {
  eager: true,
  import: 'default',
  query: '?url',
});

export const violetAssets = Object.fromEntries(
  Object.entries(assetImports).map(([path, url]) => [path.split('/').pop(), url])
);

const slugify = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Supplied photographic cover board mapping (01..17) excluding printed labels & gutters
export const PHOTO_COVERS = [
  'SafeLine + Wazuh',
  'Splunk login dashboard',
  'Wazuh home lab',
  'PowerShell monitoring',
  'SafeLine web firewall',
  'Security log analyzer',
  'VaultTrail',
  'Wireshark traffic analysis',
  'Mini SIEM',
  'Windows log analysis',
  'Nmap service inventory',
  'Windows connection review',
  'DNS cache investigation',
  'pfSense + Wazuh SOC Lab',
  'CineVerse',
  'TrustVault',
  'Bank loan manager',
];

const BOARD_COLUMNS = [
  [21, 337],
  [356, 668],
  [687, 1002],
];

const BOARD_ROWS = [
  [117, 303],
  [367, 549],
  [616, 800],
  [867, 1039],
  [1102, 1264],
  [1329, 1473],
];

export function getPhotoCropStyle(title) {
  const i = PHOTO_COVERS.indexOf(title);
  if (i < 0) return null;
  const [l, r] = BOARD_COLUMNS[i % 3];
  const [t, b] = BOARD_ROWS[Math.floor(i / 3)];
  const cx = (l + r) / 2;
  const cy = (t + b) / 2;
  const w = Math.min(r - l, ((b - t) * 16) / 9) - 2;
  const h = (w * 9) / 16;
  return {
    width: `${102400 / w}%`,
    height: `${153600 / h}%`,
    left: `${50 - (100 * cx) / w}%`,
    top: `${50 - (100 * cy) / h}%`,
    bottom: 'auto',
    right: 'auto',
    maxWidth: 'none',
    objectFit: 'fill',
    transformOrigin: `${(100 * cx) / 1024}% ${(100 * cy) / 1536}%`,
  };
}

export const enrichedProjects = rawProjects.map((p, idx) => {
  const {
    title,
    slug: customSlug = '',
    category,
    tools,
    summary,
    method,
    lesson,
    repo = '',
    photos = [],
    flow = [],
    steps = [],
    start = 0,
    cover = '',
    featured = false,
    relatedRepos = [],
  } = p;

  const screenshots = photos.map(([file, caption], sIdx) => ({
    file,
    caption,
    url: violetAssets[file] || '',
    index: sIdx,
  }));

  const initialIndex =
    screenshots.length > 0
      ? Math.max(0, Math.min(start || 0, screenshots.length - 1))
      : 0;

  const highlights = (steps || []).map((s, hIdx) => ({
    stepNumber: String(hIdx + 1).padStart(2, '0'),
    file: screenshots[s.index]?.file || `step-${hIdx + 1}`,
    caption: s.label,
    screenshotIndex: screenshots[s.index] ? s.index : 0,
  }));

  const boardOrder = PHOTO_COVERS.indexOf(title);
  const number = String(boardOrder >= 0
    ? boardOrder + 1
    : PHOTO_COVERS.length + rawProjects.slice(0, idx + 1).filter((item) => !PHOTO_COVERS.includes(item.title)).length
  ).padStart(2, '0');

  return {
    index: idx,
    number,
    slug: customSlug || slugify(title),
    title,
    category,
    tools,
    toolsList: tools.split(/\s*\/\s*/).filter(Boolean),
    summary,
    work: method,
    lesson,
    githubUrl: repo,
    relatedRepos,
    screenshots,
    workflow: flow,
    labCoverUrl: violetAssets[cover] || '',
    photoBoardUrl: violetAssets['photo-board.webp'] || '',
    photoCropStyle: getPhotoCropStyle(title),
    initialIndex,
    highlights,
    isFeatured: Boolean(featured),
  };
});

export const featuredProjects = enrichedProjects.filter((p) => p.isFeatured);
export const catalogProjects = enrichedProjects.filter((p) => !p.isFeatured);

export const projectCategories = [
  'All',
  ...new Set(enrichedProjects.map((p) => p.category)),
];

export const skillGroups = [
  {
    id: 'siem',
    title: 'SIEM and Security Monitoring',
    items: [
      {
        name: 'Splunk',
        tag: 'SPL & Dashboards',
        matchTerms: ['splunk', 'spl', 'siem'],
      },
      {
        name: 'Wazuh',
        tag: 'SIEM / XDR',
        matchTerms: ['wazuh'],
      },
      {
        name: 'Windows Event Viewer',
        tag: 'Audit Logs',
        matchTerms: ['event viewer', 'event id', 'windows log analysis', '4624', '4625', '4698', '4740'],
      },
      {
        name: 'MITRE ATT&CK',
        tag: 'Technique Mapping',
        matchTerms: ['wazuh', 'splunk', 'powershell'],
      },
    ],
  },
  {
    id: 'network',
    title: 'Network Security',
    items: [
      {
        name: 'Wireshark',
        tag: 'Packet Inspection',
        matchTerms: ['wireshark', 'dns', 'tcp'],
      },
      {
        name: 'Nmap',
        tag: 'Service Enumeration',
        matchTerms: ['nmap'],
      },
      {
        name: 'pfSense',
        tag: 'Firewall & Routing',
        matchTerms: ['pfsense'],
      },
    ],
  },
  {
    id: 'web',
    title: 'Web & Vulnerability Security',
    items: [
      {
        name: 'SafeLine WAF',
        tag: 'Reverse Proxy WAF',
        matchTerms: ['safeline'],
      },
      {
        name: 'Burp Suite',
        tag: 'HTTP Request Review',
        matchTerms: ['burp suite', 'safeline', 'web', 'http'],
      },
      {
        name: 'Nessus',
        tag: 'Vulnerability Scanning',
        matchTerms: ['nmap', 'service', 'port'],
      },
      {
        name: 'OWASP Top 10',
        tag: 'Web Risk Checks',
        matchTerms: ['owasp', 'juice shop', 'safeline', 'trustvault', 'vaulttrail'],
      },
    ],
  },
  {
    id: 'os',
    title: 'Operating Systems',
    items: [
      {
        name: 'Windows',
        tag: 'Endpoint Logs & Defender',
        matchTerms: ['windows', 'event id', 'netstat', 'tasklist'],
      },
      {
        name: 'Ubuntu',
        tag: 'Server & Container Host',
        matchTerms: ['ubuntu', 'wazuh', 'safeline'],
      },
      {
        name: 'Kali Linux',
        tag: 'Lab Testing & Routing',
        matchTerms: ['kali', 'pfsense', 'nmap'],
      },
    ],
  },
  {
    id: 'scripting',
    title: 'Programming and Scripting',
    items: [
      {
        name: 'Python',
        tag: 'Security & Automation',
        matchTerms: ['python', 'flask', 'pandas', 'streamlit'],
      },
      {
        name: 'PowerShell',
        tag: 'Script Block & Telemetry',
        matchTerms: ['powershell', '4104'],
      },
      {
        name: 'JavaScript',
        tag: 'Frontend & Full-Stack',
        matchTerms: ['react', 'node', 'express', 'cineverse', 'vaulttrail', 'trustvault'],
      },
      {
        name: 'SQL',
        tag: 'PostgreSQL & Queries',
        matchTerms: ['postgresql', 'supabase', 'snowflake'],
      },
    ],
  },
  {
    id: 'dev-tools',
    title: 'Development and Tools',
    items: [
      {
        name: 'React',
        tag: 'Web Interfaces',
        matchTerms: ['react', 'cineverse', 'vaulttrail', 'trustvault'],
      },
      {
        name: 'Node.js',
        tag: 'API & Auth Services',
        matchTerms: ['node', 'express', 'trustvault'],
      },
      {
        name: 'PostgreSQL',
        tag: 'Relational Storage',
        matchTerms: ['postgresql', 'supabase'],
      },
      {
        name: 'Docker',
        tag: 'Containerized Labs',
        matchTerms: ['docker', 'safeline'],
      },
      {
        name: 'Git',
        tag: 'Version Control & CI',
        matchTerms: ['github', 'vaulttrail'],
      },
      {
        name: 'VirtualBox',
        tag: 'Virtual Lab Networks',
        matchTerms: ['virtualbox', 'wazuh', 'pfsense'],
      },
    ],
  },
];

export function findProjectsForSkill(skillItem) {
  const terms = skillItem.matchTerms.map((t) => t.toLowerCase());
  return enrichedProjects.filter((proj) => {
    const haystack = `${proj.title} ${proj.tools} ${proj.summary} ${proj.work}`.toLowerCase();
    return terms.some((term) => haystack.includes(term));
  });
}

export const HERO_ROLES = [
  'Entry-Level SOC Analyst',
  'Security Operations & Threat Detection',
  'Blue Team Lab Investigator',
];

export const SIMULATED_SOC_ALERTS = [
  {
    id: 'SOC-SIM-403',
    timestamp: '14:08:12 UTC',
    severity: 'HIGH',
    category: 'Web Application Attack',
    title: 'XSS Payload Blocked at SafeLine WAF',
    sourceIp: '192.0.2.7 (Simulated)',
    asset: 'ubuntu-waf-lab-01',
    ruleId: 'Wazuh Rule 100504 · HTTP 403',
    status: 'Blocked & Logged',
    classification: 'Reflected Cross-Site Scripting Attempt (Simulated)',
    summary:
      'SafeLine reverse proxy returned HTTP 403 and logged the request in Nginx access logs; Wazuh decoder triggered a level 10 correlation alert.',
    response: [
      'Confirm HTTP 403 enforcement in SafeLine access logs and verify backend origin isolation.',
      'Inspect Wazuh Rule 100504 alert payload and correlate repeated source IP requests.',
      'Document IOC (192.0.2.7) and confirm Active Response policy state before closing lab ticket.',
    ],
  },
  {
    id: 'SOC-SIM-4625',
    timestamp: '14:11:45 UTC',
    severity: 'HIGH',
    category: 'Credential Access',
    title: 'Repeated Failed Logons (Event ID 4625)',
    sourceIp: '198.51.100.14 (Simulated)',
    asset: 'win10-soc-endpoint',
    ruleId: 'Wazuh Rule 60122 · Auth Failure',
    status: 'Under Investigation',
    classification: 'Brute-Force Authentication Pattern (Simulated)',
    summary:
      'Multiple consecutive failed logon attempts recorded for a non-existent local account within a short time window.',
    response: [
      'Filter Windows Security logs for Event ID 4625 and inspect Logon Type + Status/SubStatus codes.',
      'Cross-reference subsequent Event ID 4740 (Account Lockout) or 4624 (Successful Logon).',
      'Verify source host ownership and apply account lockout threshold hardening.',
    ],
  },
  {
    id: 'SOC-SIM-4104',
    timestamp: '14:14:03 UTC',
    severity: 'MEDIUM',
    category: 'Execution Telemetry',
    title: 'PowerShell Script Block Executed (Event ID 4104)',
    sourceIp: 'Local Host',
    asset: 'win10-soc-endpoint',
    ruleId: 'Wazuh Rule 91843 · PowerShell Audit',
    status: 'Reviewed',
    classification: 'Endpoint Administrative Scripting (Simulated)',
    summary:
      'PowerShell Script Block Logging captured command activity modifying local monitoring configuration.',
    response: [
      'Inspect full ScriptBlockText inside Event ID 4104 and compare execution timestamp.',
      'Verify user context and parent process tree to rule out unauthorized script execution.',
      'Classify as expected lab baseline if matched to documented admin change window.',
    ],
  },
  {
    id: 'SOC-SIM-4698',
    timestamp: '14:17:29 UTC',
    severity: 'MEDIUM',
    category: 'Persistence Check',
    title: 'Scheduled Task Registered (Event ID 4698)',
    sourceIp: 'Local Host',
    asset: 'win10-soc-endpoint',
    ruleId: 'Windows Auditing · Persistence',
    status: 'Investigating',
    classification: 'Scheduled Task Creation Review (Simulated)',
    summary:
      'A new Windows scheduled task was registered and forwarded to Wazuh for analyst verification.',
    response: [
      'Review TaskName, TaskContent XML action path, and SubjectUserName in Event ID 4698.',
      'Confirm binary signature and business/lab justification before permitting persistence.',
    ],
  },
  {
    id: 'SOC-SIM-NMAP',
    timestamp: '14:21:10 UTC',
    severity: 'INFO',
    category: 'Network Discovery',
    title: 'Service Port Enumeration Baseline Check',
    sourceIp: '10.0.2.15 (Simulated)',
    asset: 'kali-lab-scanner',
    ruleId: 'pfSense / Netstat Baseline',
    status: 'Resolved',
    classification: 'Authorized Lab Inventory Scan (Simulated)',
    summary:
      'Listening ports matched documented local services including Splunk and PostgreSQL.',
    response: [
      'Compare discovered open TCP ports against approved local service inventory.',
      'Confirm firewall segmentation rules on pfSense LAN/WAN interfaces.',
    ],
  },
];

export { person, rawSkills, experience, education, certificates, events };
