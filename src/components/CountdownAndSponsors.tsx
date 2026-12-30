import React, { useEffect, useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { ChromeAlarmClock } from './ChromeAlarmClock';
import { KEY_MILESTONES } from '../data/content';
import { GALA_TARGET_MS, getCountdownParts, padTwo } from '../utils/countdown';

export const CountdownAndSponsors: React.FC = () => {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const parts = getCountdownParts(nowMs, GALA_TARGET_MS);

  return (
    <section
      id="ceremonie"
      aria-label="Compte à rebours jusqu'au 26 juin 2027"
      className="relative scroll-mt-20 overflow-hidden bg-[#060A08] text-[#F5F1E8]"
    >
      {/* Subtle emerald architectural grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(25,184,73,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(25,184,73,0.06)_1px,transparent_1px)] bg-[size:64px_64px]"
      />
      {/* Ambient emerald & warm gold spotlights behind centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(56%_52%_at_50%_42%,rgba(11,142,54,0.20)_0%,rgba(6,10,8,0.68)_58%,rgba(5,8,7,0.96)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[34%] h-[340px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,rgba(243,180,40,0.12)_0%,rgba(11,142,54,0.08)_46%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 pb-14 pt-24 sm:px-8 sm:pb-16 sm:pt-28 lg:px-14">
        {/* Subtle top brand bar */}
        <div className="mb-8 flex items-center justify-center sm:mb-10 sm:justify-between">
          <span className="hidden items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#F3B428] sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#19B849]" aria-hidden="true" />
            <span>Soirée de gala · 1re édition</span>
          </span>
          <span className="font-display text-sm font-semibold tracking-[-0.01em] text-[#F3B428]">
            #IBIOLAInterAwards2027
          </span>
        </div>

        {/* Centerpiece: Metallic Twin-Bell Alarm Clock overlapping Slanted Emerald Ribbon */}
        <div className="mx-auto flex max-w-[780px] flex-col items-center justify-center sm:flex-row sm:items-center">
          {/* Glossy Chrome Alarm Clock with gold/emerald accents */}
          <div className="relative z-20 -mb-4 w-[176px] shrink-0 -rotate-[4deg] drop-shadow-[0_24px_34px_rgba(0,0,0,0.65)] sm:-mb-0 sm:-mr-12 sm:w-[228px] lg:w-[258px]">
            <ChromeAlarmClock className="h-auto w-full" />
          </div>

          {/* Slanted Emerald Green Countdown Ticket Banner with subtle gold rim */}
          <div
            role="timer"
            aria-live="off"
            aria-label={`${parts.days} jours, ${parts.hours} heures, ${parts.minutes} minutes, ${parts.seconds} secondes restantes`}
            className="relative z-10 w-full max-w-[460px] -skew-x-[3deg] rounded-[18px] border border-[#F3B428]/50 bg-gradient-to-br from-[#19B849] via-[#0B8E36] to-[#045E21] px-6 py-7 text-white shadow-[0_24px_56px_-14px_rgba(11,142,54,0.52)] sm:max-w-[520px] sm:py-9 sm:pl-16 sm:pr-10"
          >
            {/* Soft glossy top sheen on ribbon */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[18px] bg-gradient-to-b from-white/18 to-transparent"
            />
            {/* Vertical ticket perforation dashed line in warm gold */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block sm:absolute sm:bottom-5 sm:left-11 sm:top-5 sm:border-l-[1.5px] sm:border-dashed sm:border-[#F3B428]/70"
            />

            {/* Counter-skewed crisp upright typography */}
            <div className="relative skew-x-[3deg]">
              {parts.isComplete ? (
                <p className="text-center font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-left sm:text-3xl">
                  La cérémonie a commencé !
                </p>
              ) : (
                <div className="flex flex-col items-center sm:items-start">
                  <div className="flex items-center justify-center gap-3.5 sm:justify-start sm:gap-5">
                    <span className="font-display text-[clamp(4rem,11vw,6.2rem)] font-extrabold leading-[0.86] tracking-[-0.04em] tabular-nums text-[#FFF9E6] drop-shadow-[0_4px_12px_rgba(0,0,0,0.28)]">
                      {parts.days}
                    </span>
                    <div className="flex flex-col leading-none text-left">
                      <span className="font-body text-[15px] font-medium text-white/95 sm:text-[18px]">
                        Plus que
                      </span>
                      <span className="mt-1 font-display text-[clamp(1.65rem,4vw,2.35rem)] font-extrabold uppercase tracking-[0.02em] text-[#FDE68A]">
                        Jours
                      </span>
                      <span className="mt-0.5 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-white/90 sm:text-[15px]">
                        Restants
                      </span>
                    </div>
                  </div>

                  {/* Live H / M / S ticker tucked cleanly beneath */}
                  <div className="mt-4 flex items-center gap-2 border-t border-[#F3B428]/35 pt-3 font-display text-sm font-semibold tabular-nums tracking-[0.06em] text-white sm:text-[15px]">
                    <span>{padTwo(parts.hours)}h</span>
                    <span aria-hidden="true" className="text-[#FDE68A]/75">:</span>
                    <span>{padTwo(parts.minutes)}m</span>
                    <span aria-hidden="true" className="text-[#FDE68A]/75">:</span>
                    <span>{padTwo(parts.seconds)}s</span>
                    <span className="ml-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FDE68A]">
                      en direct
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clean centered callout headline */}
        <h2 className="mx-auto mt-10 max-w-[680px] text-center font-display text-[clamp(1.45rem,2.8vw,2.15rem)] font-medium leading-[1.3] tracking-[-0.015em] text-[#F5F1E8] sm:mt-12">
          Talents, jury et partenaires, ne manquez pas la{' '}
          <span className="font-bold text-[#F3B428]">1re édition</span> des{' '}
          <span className="text-[#2CD462]">IBIOLA-INTER AWARDS</span>
        </h2>

        {/* Crisp green-and-gold Event Details Box on obsidian black */}
        <div className="mt-7 flex justify-center sm:mt-8">
          <div className="inline-flex flex-col items-center gap-3 rounded-xl border border-[#F3B428]/45 bg-[#0A130E]/95 px-6 py-3.5 text-[15px] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.75),0_0_0_1px_rgba(25,184,73,0.22)] sm:flex-row sm:gap-6 sm:px-8">
            <span className="inline-flex items-center gap-2.5 whitespace-nowrap font-body text-[#E8EDE9]">
              <Calendar className="h-5 w-5 text-[#19B849]" aria-hidden="true" />
              <span>
                <strong className="font-bold text-[#F3B428]">26 juin 2027</strong> · 18h00 WAT
              </span>
            </span>
            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-[#F3B428]/30 sm:inline-block"
            />
            <span className="inline-flex items-center gap-2 whitespace-nowrap font-display text-[15px] font-bold uppercase tracking-[0.04em] text-[#F5F1E8]">
              <MapPin className="h-5 w-5 text-[#F3B428]" aria-hidden="true" />
              <span>Cotonou, Bénin</span>
            </span>
          </div>
        </div>
      </div>

      {/* Rich bottom emerald strip with gold seam showcasing the 3 official calendar milestones */}
      <div className="relative z-10 border-t border-[#F3B428]/40 bg-gradient-to-r from-[#044F1C] via-[#0B8E36] to-[#044F1C] text-white">
        <div className="mx-auto grid max-w-[1160px] grid-cols-1 divide-y divide-[#F3B428]/25 px-5 py-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-14">
          {KEY_MILESTONES.map((item, idx) => (
            <div
              key={item.date}
              className="flex flex-col items-center justify-center py-2.5 text-center sm:px-5 sm:py-1"
            >
              <span className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FDE68A]">
                Étape {idx + 1} · {item.date}
              </span>
              <span className="mt-0.5 font-display text-[14.5px] font-semibold text-white">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
