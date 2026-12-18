import { Briefcase, Github, GraduationCap, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  education,
  experience,
  person,
} from '../../data/socPortfolioAdapter';

export default function AboutTimelineSection() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 border-b border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Heading + Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-4"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4B5FD]">
              // 04 &nbsp; ABOUT ME
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Defensive Mindset &amp; Background
            </h2>
            <p className="text-lg sm:text-xl text-white/95 leading-relaxed">
              {person.intro}
            </p>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              {person.focus}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={person.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-[#C4B5FD] bg-[#0D0B16] border border-[#8B5CF6]/35 hover:border-[#C4B5FD]"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-[#C4B5FD] bg-[#0D0B16] border border-[#8B5CF6]/35 hover:border-[#C4B5FD]"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Animated Experience & Education Vertical Timelines */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Experience Timeline */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#C4B5FD]">
                <Briefcase className="w-4 h-4 text-[#A855F7]" />
                <span>Internship Experience</span>
              </div>

              <div className="relative pl-6 space-y-6">
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformOrigin: 'top' }}
                  className="absolute left-2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#8B5CF6] via-[#A855F7] to-[#22D3EE]/30"
                />

                {experience.map(([role, org, desc], idx) => (
                  <motion.article
                    key={org}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="relative soc-glass rounded-2xl p-5 space-y-2"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[22px] top-6 w-3 h-3 rounded-full bg-[#050508] border-2 border-[#A855F7] shadow-[0_0_10px_rgba(168,85,247,0.8)]"
                    />
                    <h3 className="font-display text-base font-bold text-white">
                      {role}
                    </h3>
                    <p className="font-mono text-xs text-[#C4B5FD]">{org}</p>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      {desc}
                    </p>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Education Timeline */}
            <div className="space-y-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#C4B5FD]">
                <GraduationCap className="w-4 h-4 text-[#22D3EE]" />
                <span>Education</span>
              </div>

              <div className="relative pl-6 space-y-5">
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformOrigin: 'top' }}
                  className="absolute left-2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#22D3EE] via-[#8B5CF6] to-[#A855F7]/30"
                />

                {education.map(([degree, school, year], idx) => (
                  <motion.article
                    key={degree}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="relative soc-glass rounded-2xl p-4 sm:p-5 space-y-1.5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[22px] top-5 w-3 h-3 rounded-full bg-[#050508] border-2 border-[#22D3EE] shadow-[0_0_10px_rgba(34,211,238,0.65)]"
                    />
                    <span className="inline-block font-mono text-[11px] text-[#22D3EE]">
                      {year}
                    </span>
                    <h3 className="font-display text-sm sm:text-base font-bold text-white">
                      {degree}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A1AA]">{school}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
