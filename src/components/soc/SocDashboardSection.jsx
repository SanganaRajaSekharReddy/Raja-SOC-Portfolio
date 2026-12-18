import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { SIMULATED_SOC_ALERTS } from '../../data/socPortfolioAdapter';
import GlobeFallback from './GlobeFallback';

const ThreatGlobe3D = lazy(() => import('./ThreatGlobe3D'));

const CHART_BUCKETS = [
  { label: '08:00', success: 38, failed: 12 },
  { label: '10:00', success: 44, failed: 18 },
  { label: '12:00', success: 52, failed: 41 },
  { label: '14:00', success: 46, failed: 29 },
  { label: '16:00', success: 61, failed: 15 },
  { label: '18:00', success: 49, failed: 9 },
];

function severityBadge(sev) {
  if (sev === 'HIGH') return 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/40';
  if (sev === 'MEDIUM') return 'bg-amber-500/15 text-amber-300 border-amber-400/40';
  return 'bg-[#22D3EE]/15 text-[#22D3EE] border-[#22D3EE]/40';
}

export default function SocDashboardSection() {
  const shouldReduceMotion = useReducedMotion();
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [selectedId, setSelectedId] = useState(SIMULATED_SOC_ALERTS[0].id);
  const [resolvedIds, setResolvedIds] = useState(() => new Set(['SOC-SIM-NMAP']));
  const [globePaused, setGlobePaused] = useState(Boolean(shouldReduceMotion));
  const [use3DGlobe, setUse3DGlobe] = useState(false);
  const [globeVisible, setGlobeVisible] = useState(false);
  const globeCardRef = useRef(null);

  useEffect(() => {
    const checkSupport = () => {
      try {
        const isDesktop = window.innerWidth >= 768;
        const canvas = document.createElement('canvas');
        const hasGl = Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext('webgl2') || canvas.getContext('webgl'))
        );
        setUse3DGlobe(isDesktop && hasGl && !shouldReduceMotion);
      } catch {
        setUse3DGlobe(false);
      }
    };
    checkSupport();
    window.addEventListener('resize', checkSupport, { passive: true });
    return () => window.removeEventListener('resize', checkSupport);
  }, [shouldReduceMotion]);

  useEffect(() => {
    const node = globeCardRef.current;
    if (!node || !use3DGlobe) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setGlobeVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '150px 0px', threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [use3DGlobe]);

  const filteredAlerts = useMemo(() => {
    if (severityFilter === 'ALL') return SIMULATED_SOC_ALERTS;
    return SIMULATED_SOC_ALERTS.filter((a) => a.severity === severityFilter);
  }, [severityFilter]);

  const selectedAlert =
    SIMULATED_SOC_ALERTS.find((a) => a.id === selectedId) || SIMULATED_SOC_ALERTS[0];

  const isSelectedResolved = resolvedIds.has(selectedAlert.id);

  const toggleResolved = (id) => {
    setResolvedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section
      id="soc-lab"
      className="relative py-20 sm:py-24 border-b border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Heading + Simulation Notice */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4B5FD]">
              // 03 &nbsp; INTERACTIVE SOC DEMONSTRATION
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Security Monitoring &amp; Triage Lab
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl">
              Explore simulated authentication telemetry, inspect security alerts,
              and review Blue Team containment responses.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/35 font-mono text-xs text-rose-300 self-start">
            <AlertTriangle className="w-3.5 h-3.5 text-[#EF4444]" />
            SIMULATED TELEMETRY · DEMO ONLY
          </span>
        </div>

        {/* Top Row: Charts + 3D Threat Globe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Simulated Auth & Severity Charts */}
          <div className="lg:col-span-7 soc-glass rounded-2xl p-5 sm:p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#22D3EE]" />
                  Simulated Login &amp; Alert Activity
                </h3>
                <p className="font-mono text-[11px] text-[#A1A1AA] mt-0.5">
                  Sample telemetry modeled after Splunk &amp; Wazuh lab exercises
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono">
                <span className="inline-flex items-center gap-1.5 text-[#22C55E]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#22C55E]" /> Success
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#EF4444]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#EF4444]" /> Failed
                </span>
              </div>
            </div>

            {/* Dual Bar Chart */}
            <div className="grid grid-cols-6 gap-3 sm:gap-4 items-end h-44 pt-4 px-2 rounded-xl bg-[#07060d] border border-white/[0.06] pb-3">
              {CHART_BUCKETS.map((b) => (
                <div key={b.label} className="flex flex-col items-center gap-2 h-full justify-end">
                  <div className="flex items-end gap-1.5 w-full justify-center h-28">
                    <div
                      title={`Simulated Success: ${b.success}`}
                      className="w-3 sm:w-4 rounded-t bg-[#22C55E]/85 transition-all"
                      style={{ height: `${Math.round((b.success / 65) * 100)}%` }}
                    />
                    <div
                      title={`Simulated Failed: ${b.failed}`}
                      className="w-3 sm:w-4 rounded-t bg-[#EF4444]/85 transition-all"
                      style={{ height: `${Math.round((b.failed / 65) * 100)}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-[#A1A1AA]">{b.label}</span>
                </div>
              ))}
            </div>

            {/* Severity Summary Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl p-3 bg-[#0D0B16] border border-[#8B5CF6]/25">
                <p className="font-mono text-[10px] text-[#A1A1AA]">SIMULATED EVENTS</p>
                <p className="font-display text-xl font-bold text-white mt-1">300</p>
              </div>
              <div className="rounded-xl p-3 bg-[#0D0B16] border border-[#EF4444]/30">
                <p className="font-mono text-[10px] text-[#EF4444]">HIGH ALERTS</p>
                <p className="font-display text-xl font-bold text-white mt-1">2</p>
              </div>
              <div className="rounded-xl p-3 bg-[#0D0B16] border border-amber-400/30">
                <p className="font-mono text-[10px] text-amber-300">MEDIUM ALERTS</p>
                <p className="font-display text-xl font-bold text-white mt-1">2</p>
              </div>
              <div className="rounded-xl p-3 bg-[#0D0B16] border border-[#22C55E]/30">
                <p className="font-mono text-[10px] text-[#22C55E]">RESOLVED IN LAB</p>
                <p className="font-display text-xl font-bold text-white mt-1">
                  {resolvedIds.size}
                </p>
              </div>
            </div>
          </div>

          {/* 3D Threat Globe Card (hidden on mobile; three.js loaded only when visible) */}
          <div
            ref={globeCardRef}
            className="hidden md:flex lg:col-span-5 soc-glass rounded-2xl p-5 flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Threat Telemetry Globe
                </h3>
                <p className="font-mono text-[11px] text-[#A1A1AA]">
                  Simulated network nodes · drag to rotate
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGlobePaused((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-[#C4B5FD] bg-[#15111f] border border-[#554569] hover:border-[#A855F7]"
              >
                {globePaused ? (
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

            <div className="relative h-64 sm:h-72">
              {use3DGlobe && globeVisible ? (
                <Suspense fallback={<GlobeFallback />}>
                  <ThreatGlobe3D paused={globePaused} />
                </Suspense>
              ) : (
                <GlobeFallback />
              )}
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] text-[#A1A1AA]">
              <span>SIMULATED ATTACK ARCS</span>
              <span className="text-[#22D3EE]">
                {use3DGlobe && globeVisible
                  ? 'WebGL 3D Active'
                  : use3DGlobe
                  ? 'WebGL 3D Deferred'
                  : 'Lightweight 2D Fallback'}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Row: Interactive Alert Table + Incident Investigation Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Event Table */}
          <div className="lg:col-span-7 soc-glass rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#A855F7]" />
                Simulated Security Event Queue
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {['ALL', 'HIGH', 'MEDIUM', 'INFO'].map((sev) => (
                  <button
                    key={sev}
                    type="button"
                    onClick={() => setSeverityFilter(sev)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition-colors ${
                      severityFilter === sev
                        ? 'bg-[#8B5CF6] text-white border-[#8B5CF6]'
                        : 'bg-[#0D0B16] text-[#A1A1AA] border-white/10 hover:text-white'
                    }`}
                  >
                    {sev}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {filteredAlerts.map((alert) => {
                const selected = alert.id === selectedAlert.id;
                const resolved = resolvedIds.has(alert.id);
                return (
                  <button
                    key={alert.id}
                    type="button"
                    onClick={() => setSelectedId(alert.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                      selected
                        ? 'bg-[#1c1430] border-[#A855F7]'
                        : 'bg-[#0D0B16]/75 border-white/[0.06] hover:border-[#8B5CF6]/45'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono border ${severityBadge(
                            alert.severity
                          )}`}
                        >
                          {alert.severity}
                        </span>
                        <span className="font-mono text-[11px] text-[#A1A1AA]">
                          {alert.timestamp}
                        </span>
                        <span className="font-mono text-[11px] text-[#C4B5FD]">
                          {alert.asset}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-white truncate">
                        {alert.title}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 font-mono text-[11px] px-2.5 py-1 rounded-full border ${
                        resolved
                          ? 'bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/35'
                          : 'bg-white/[0.04] text-[#C4B5FD] border-white/10'
                      }`}
                    >
                      {resolved ? 'Resolved' : alert.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Incident Investigation Panel */}
          <div className="lg:col-span-5 soc-glass rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                <div>
                  <p className="font-mono text-[11px] text-[#22D3EE] uppercase">
                    Incident Investigation · {selectedAlert.id}
                  </p>
                  <h3 className="font-display text-lg font-bold text-white mt-0.5">
                    {selectedAlert.title}
                  </h3>
                </div>
                <span
                  className={`px-2.5 py-1 rounded text-[11px] font-mono border ${severityBadge(
                    selectedAlert.severity
                  )}`}
                >
                  {selectedAlert.severity}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-2.5 rounded-lg bg-[#0D0B16] border border-white/[0.06]">
                  <span className="block text-[10px] text-[#A1A1AA]">CLASSIFICATION</span>
                  <span className="text-white">{selectedAlert.category}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#0D0B16] border border-white/[0.06]">
                  <span className="block text-[10px] text-[#A1A1AA]">SOURCE</span>
                  <span className="text-[#C4B5FD]">{selectedAlert.sourceIp}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {selectedAlert.summary}
              </p>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#C4B5FD]">
                  Recommended Blue Team Response
                </p>
                <ul className="space-y-1.5">
                  {selectedAlert.response.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#A1A1AA]"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleResolved(selectedAlert.id)}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold transition-all ${
                isSelectedResolved
                  ? 'bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/45'
                  : 'bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white hover:brightness-110'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isSelectedResolved
                ? 'Simulated Incident Resolved (Click to Reopen)'
                : 'Simulate Incident Resolution'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
