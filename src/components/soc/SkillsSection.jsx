import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Boxes,
  Bug,
  Code2,
  Container,
  Cpu,
  Database,
  FileText,
  Flame,
  GitBranch,
  GlobeLock,
  Lock,
  Monitor,
  Network,
  Radar,
  ScanSearch,
  Search,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  TerminalSquare,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  experience,
  findProjectsForSkill,
  skillGroups,
} from '../../data/socPortfolioAdapter';

const SKILL_ICON = {
  Splunk: Search,
  Wazuh: ShieldCheck,
  'Windows Event Viewer': FileText,
  Wireshark: Radar,
  Nmap: ScanSearch,
  pfSense: Flame,
  'SafeLine WAF': Shield,
  'Burp Suite': GlobeLock,
  Nessus: Bug,
  Windows: Monitor,
  Ubuntu: Server,
  'Kali Linux': Terminal,
  Python: Code2,
  PowerShell: TerminalSquare,
  JavaScript: Cpu,
  SQL: Database,
  React: Activity,
  'Node.js': Server,
  PostgreSQL: Database,
  Docker: Container,
  Git: GitBranch,
  VirtualBox: Boxes,
};

const GROUP_ICON = {
  siem: Activity,
  network: Network,
  web: Lock,
  os: Monitor,
  scripting: Code2,
  'dev-tools': Boxes,
};

export default function SkillsSection({ onOpenProject }) {
  const [selectedSkill, setSelectedSkill] = useState(null);

  const relatedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return findProjectsForSkill(selectedSkill);
  }, [selectedSkill]);

  const relatedExperience = useMemo(() => {
    if (!selectedSkill) return [];
    const terms = selectedSkill.matchTerms.map((t) => t.toLowerCase());
    return experience.filter(([role, org, desc]) =>
      terms.some((term) => `${role} ${org} ${desc}`.toLowerCase().includes(term))
    );
  }, [selectedSkill]);

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 border-b border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4B5FD]">
            // 02 &nbsp; TECHNICAL SKILLS
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Security Stack &amp; Tooling
          </h2>
          <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl">
            Select any technology below to inspect matching labs and documented
            experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {skillGroups.map((group, idx) => {
            const GroupIcon = GROUP_ICON[group.id] || Shield;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: 'easeOut',
                }}
                className="soc-glass soc-glass-hover rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="p-2.5 rounded-xl bg-[#15111f] border border-[#8B5CF6]/30 text-[#A855F7]">
                    <GroupIcon className="w-5 h-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {group.title}
                  </h3>
                </div>

                <div className="space-y-2">
                  {group.items.map((item) => {
                    const Icon = SKILL_ICON[item.name] || ShieldCheck;
                    const active = selectedSkill?.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() =>
                          setSelectedSkill((prev) =>
                            prev?.name === item.name ? null : item
                          )
                        }
                        aria-pressed={active}
                        className={`w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-all ${
                          active
                            ? 'bg-[#8B5CF6]/25 border-[#C4B5FD] text-white'
                            : 'bg-white/[0.02] border-white/[0.06] text-slate-200 hover:border-[#8B5CF6]/55 hover:bg-[#8B5CF6]/10'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-4 h-4 text-[#C4B5FD] shrink-0" />
                          <span className="text-sm font-medium truncate">
                            {item.name}
                          </span>
                        </span>
                        <span className="font-mono text-[10px] text-[#A1A1AA] shrink-0">
                          {item.tag}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Skill Detail Panel */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="soc-glass rounded-2xl p-6 border border-[#A855F7]/50 space-y-5"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] pb-3">
                <div>
                  <p className="font-mono text-[11px] text-[#22D3EE] uppercase">
                    Skill Cross-Reference · {selectedSkill.tag}
                  </p>
                  <h3 className="font-display text-xl font-bold text-white mt-0.5">
                    {selectedSkill.name} — Related Labs &amp; Experience
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close skill cross-reference"
                  className="p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/5"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {relatedProjects.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {relatedProjects.map((proj) => (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => onOpenProject?.(proj)}
                      className="text-left p-4 rounded-xl bg-[#0D0B16] border border-[#554569] hover:border-[#C4B5FD] transition-colors flex flex-col justify-between gap-2"
                    >
                      <div>
                        <span className="font-mono text-[10px] text-[#C4B5FD] uppercase">
                          {proj.category}
                        </span>
                        <h4 className="font-display text-sm font-bold text-white mt-0.5 flex items-center justify-between gap-2">
                          <span>{proj.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#A855F7] shrink-0" />
                        </h4>
                        <p className="text-xs text-[#A1A1AA] mt-1 line-clamp-2">
                          {proj.summary}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#A1A1AA]">
                  Applied across security fundamentals, coursework, and lab testing setups.
                </p>
              )}

              {relatedExperience.length > 0 && (
                <div className="pt-2 border-t border-white/[0.06] space-y-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#C4B5FD]">
                    Related Internship Experience
                  </p>
                  {relatedExperience.map(([role, org, desc]) => (
                    <div
                      key={org}
                      className="p-3.5 rounded-xl bg-[#0D0B16] border border-[#8B5CF6]/25 text-xs sm:text-sm"
                    >
                      <strong className="text-white">
                        {role} · {org}
                      </strong>
                      <p className="text-[#A1A1AA] mt-1">{desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
