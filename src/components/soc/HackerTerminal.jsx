import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Terminal } from 'lucide-react';
import {
  certificates,
  education,
  enrichedProjects,
  experience,
  person,
  skillGroups,
  violetAssets,
} from '../../data/socPortfolioAdapter';

const QUICK_COMMANDS = [
  'help',
  'whoami',
  'skills',
  'projects',
  'certificates',
  'contact',
  'clear',
];

const SIMULATED_STREAM = [
  {
    time: '00:01',
    tag: 'ALERT',
    color: '#EF4444',
    text: 'Authentication failure detected (Event ID 4625 · simulated lab)',
  },
  {
    time: '00:03',
    tag: 'ERROR 403',
    color: '#EF4444',
    text: 'HTTP 403 Access Denied — SafeLine WAF blocked test XSS request',
  },
  {
    time: '00:05',
    tag: 'WARNING',
    color: '#F59E0B',
    text: 'Suspicious login detected from 192.0.2.7 (simulated test source)',
  },
  {
    time: '00:07',
    tag: 'BLOCK',
    color: '#A855F7',
    text: 'Firewall request blocked · Rule 100504 correlated in Wazuh',
  },
  {
    time: '00:09',
    tag: 'ANALYZED',
    color: '#22D3EE',
    text: 'Security event analyzed across SafeLine + Wazuh telemetry',
  },
  {
    time: '00:11',
    tag: 'RESOLVED',
    color: '#22C55E',
    text: 'Incident resolved & documented in simulated SOC workflow',
  },
];

export default function HackerTerminal({
  paused,
  onTogglePause,
  currentEvent,
  onNavigateSection,
  onOpenResume,
}) {
  const [streamIndex, setStreamIndex] = useState(0);
  const [typedStream, setTypedStream] = useState(SIMULATED_STREAM[0].text);
  const [commandInput, setCommandInput] = useState('');
  const [logs, setLogs] = useState([
    {
      kind: 'system',
      text: 'SIMULATED CYBERSECURITY TERMINAL // Type "help" for available commands.',
    },
  ]);

  const scrollBoxRef = useRef(null);

  // Simulated SOC activity ticker + typing effect
  useEffect(() => {
    if (paused) return undefined;

    const entry = SIMULATED_STREAM[streamIndex];
    let charIdx = 0;
    setTypedStream('');

    const typeTimer = setInterval(() => {
      charIdx += 2;
      setTypedStream(entry.text.slice(0, charIdx));
      if (charIdx >= entry.text.length) {
        clearInterval(typeTimer);
      }
    }, 24);

    const nextTimer = setTimeout(() => {
      setStreamIndex((prev) => (prev + 1) % SIMULATED_STREAM.length);
    }, 2600);

    return () => {
      clearInterval(typeTimer);
      clearTimeout(nextTimer);
    };
  }, [streamIndex, paused]);

  useEffect(() => {
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = scrollBoxRef.current.scrollHeight;
    }
  }, [logs]);

  const activeSim = currentEvent
    ? {
        tag: currentEvent[0],
        text: currentEvent[1],
        color: currentEvent[3],
      }
    : SIMULATED_STREAM[streamIndex];

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLogs([]);
      return;
    }

    let out = [];
    const resumeUrl = violetAssets['RajaSekhar_Resume.pdf'];

    switch (cmd) {
      case 'help':
        out = [
          'Commands: help, whoami, skills, projects, experience, education,',
          '          certificates, resume, github, linkedin, contact, clear',
        ];
        break;
      case 'whoami':
        out = [
          `${person.name} — ${person.role}`,
          person.intro,
          person.focus,
        ];
        break;
      case 'skills':
        out = skillGroups.map(
          (g) => `${g.title}: ${g.items.map((i) => i.name).join(', ')}`
        );
        onNavigateSection?.('skills');
        break;
      case 'projects':
        out = [
          `Total indexed projects: ${enrichedProjects.length} (109 screenshots, 20 GitHub repos)`,
          ...enrichedProjects.slice(0, 6).map((p, i) => `  0${i + 1}. ${p.title} [${p.category}]`),
          'Scrolling to Featured Projects...',
        ];
        onNavigateSection?.('projects');
        break;
      case 'experience':
        out = experience.map(([r, o, d]) => `${r} @ ${o} — ${d}`);
        onNavigateSection?.('about');
        break;
      case 'education':
        out = education.map(([deg, sch, yr]) => `${deg} | ${sch} (${yr})`);
        onNavigateSection?.('about');
        break;
      case 'certificates':
        out = certificates.map(([t, org, date]) => `${t} — ${org} (${date})`);
        onNavigateSection?.('credentials');
        break;
      case 'resume':
        out = ['Opening integrated PDF viewer for RajaSekhar_Resume.pdf...'];
        if (onOpenResume) onOpenResume();
        else if (resumeUrl) window.open(resumeUrl, '_blank', 'noopener,noreferrer');
        break;
      case 'github':
        out = [`GitHub: ${person.github}`];
        window.open(person.github, '_blank', 'noopener,noreferrer');
        break;
      case 'linkedin':
        out = [`LinkedIn: ${person.linkedin}`];
        window.open(person.linkedin, '_blank', 'noopener,noreferrer');
        break;
      case 'contact':
        out = [
          `Email:    ${person.email}`,
          `GitHub:   ${person.github}`,
          `LinkedIn: ${person.linkedin}`,
        ];
        onNavigateSection?.('contact');
        break;
      default:
        out = [`Unknown command "${cmd}". Type "help" for valid commands.`];
    }

    setLogs((prev) => [
      ...prev.slice(-18),
      { kind: 'cmd', text: `raja@soc:~$ ${rawCmd.trim()}` },
      ...out.map((line) => ({ kind: 'out', text: line })),
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(commandInput);
    setCommandInput('');
  };

  return (
    <div className="rounded-2xl overflow-hidden bg-[#0D0B16]/95 border border-[#8B5CF6]/40 shadow-glass w-full max-w-2xl">
      {/* Header Bar */}
      <div className="px-3.5 py-2.5 bg-[#131022] border-b border-[#8B5CF6]/25 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#A855F7]" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#C4B5FD]">
            SOC Lab // Simulated Terminal
          </span>
        </div>

        <button
          type="button"
          onClick={onTogglePause}
          aria-pressed={paused}
          className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#A1A1AA] hover:text-white underline underline-offset-4"
        >
          {paused ? (
            <>
              <Play className="w-3 h-3 text-[#22C55E]" /> Resume
            </>
          ) : (
            <>
              <Pause className="w-3 h-3 text-[#A855F7]" /> Pause
            </>
          )}
        </button>
      </div>

      {/* Live Simulated SOC Event Ticker */}
      <div
        aria-live="off"
        className="px-3.5 py-2 bg-[#080710] border-b border-white/[0.06] font-mono text-xs flex items-center gap-2 overflow-hidden"
      >
        <span className="text-[#71717A] shrink-0">
          [{SIMULATED_STREAM[streamIndex].time}]
        </span>
        <span
          className="font-semibold shrink-0"
          style={{ color: activeSim.color }}
        >
          [{activeSim.tag}]
        </span>
        <span className="text-slate-200 truncate">
          {paused ? SIMULATED_STREAM[streamIndex].text : typedStream}
        </span>
      </div>

      {/* Interactive Output Buffer */}
      <div
        ref={scrollBoxRef}
        className="px-3.5 py-2 h-20 overflow-y-auto font-mono text-[11px] sm:text-xs space-y-1 text-left"
      >
        {logs.map((entry, idx) => (
          <div
            key={idx}
            className={
              entry.kind === 'system'
                ? 'text-[#A855F7]'
                : entry.kind === 'cmd'
                ? 'text-[#C4B5FD] pt-0.5'
                : 'text-slate-300'
            }
          >
            {entry.text}
          </div>
        ))}
      </div>

      {/* Quick Command Chips */}
      <div className="px-3.5 py-1.5 bg-[#090811] border-t border-white/[0.05] flex flex-wrap gap-1.5">
        {QUICK_COMMANDS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => executeCommand(q)}
            className="px-2 py-0.5 rounded text-[10px] font-mono text-[#C4B5FD] bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/30 border border-[#8B5CF6]/30 transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Interactive Prompt */}
      <form
        onSubmit={handleSubmit}
        className="px-3.5 py-2 bg-[#0D0B16] border-t border-[#8B5CF6]/20 flex items-center gap-2 font-mono text-xs"
      >
        <label htmlFor="soc-terminal-input" className="text-[#A855F7] shrink-0">
          raja@soc:~$
        </label>
        <input
          id="soc-terminal-input"
          type="text"
          value={commandInput}
          onChange={(e) => setCommandInput(e.target.value)}
          placeholder="type command (e.g. help, projects, certs)"
          className="flex-1 min-w-0 bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
        />
        <span
          aria-hidden="true"
          className="w-2 h-4 bg-[#C4B5FD] animate-pulse shrink-0"
        />
      </form>
    </div>
  );
}
