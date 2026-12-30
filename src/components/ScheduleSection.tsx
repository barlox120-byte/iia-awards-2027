import React, { useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { SCHEDULE_PHASES } from '../data/content';
import { GoldStar } from './AfricanMotifs';

interface ScheduleSectionProps {
  onSelectStep?: (stepTitle: string) => void;
}

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({ onSelectStep }) => {
  const [activePhaseId, setActivePhaseId] = useState(SCHEDULE_PHASES[0].id);
  const currentPhase =
    SCHEDULE_PHASES.find((phase) => phase.id === activePhaseId) ?? SCHEDULE_PHASES[0];

  const handleOpenDetails = (title: string) => {
    if (onSelectStep) onSelectStep(title);
  };

  return (
    <section
      id="ceremonie"
      aria-label="Calendrier officiel 2027"
      className="scroll-mt-20 bg-[#F4F8FC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Header + 3 Interactive Phase Tabs mirroring reference Day 1 / Day 2 / Day 3 */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-body text-[12px] font-semibold uppercase tracking-[0.18em] text-[#3195E0]">
              <GoldStar className="h-3.5 w-3.5 text-[#F3B428]" />
              <span>Programme officiel</span>
            </p>
            <h2 className="iia-text-balance mt-2.5 font-display text-[clamp(1.85rem,3.3vw,2.5rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0B2E59]">
              Calendrier des grandes étapes
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Phases du calendrier"
            className="flex flex-wrap items-center gap-2.5"
          >
            {SCHEDULE_PHASES.map((phase) => {
              const isSelected = phase.id === activePhaseId;
              return (
                <button
                  key={phase.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActivePhaseId(phase.id)}
                  className={`cursor-pointer rounded-xl px-5 py-2.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3195E0] focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#3195E0] to-[#0B2E59] text-white shadow-[0_12px_24px_-12px_rgba(11,46,89,0.55)]'
                      : 'border border-[#0B2E59]/12 bg-white text-[#0B2E59] hover:border-[#3195E0]/60'
                  }`}
                >
                  <span className="block font-display text-[13px] font-bold">
                    {phase.label}
                  </span>
                  <span
                    className={`mt-0.5 block font-body text-[11px] ${
                      isSelected ? 'text-[#FDE68A]' : 'text-[#5A7088]'
                    }`}
                  >
                    {phase.period}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Horizontal Schedule Cards matching reference layout */}
        <div
          role="tabpanel"
          aria-label={`${currentPhase.label} — ${currentPhase.period}`}
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {currentPhase.items.map((item) => (
            <article
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#0B2E59]/8 bg-white p-4 shadow-[0_12px_30px_-20px_rgba(11,46,89,0.22)] transition-transform duration-200 hover:-translate-y-0.5 sm:flex-row sm:items-stretch sm:p-5"
            >
              <div className="w-full shrink-0 overflow-hidden rounded-xl bg-[#EAF2FA] sm:w-[168px]">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] h-full w-full object-cover object-top sm:aspect-auto"
                />
              </div>

              <div className="mt-4 flex flex-1 flex-col justify-between sm:mt-0 sm:pl-5 sm:pr-10">
                <div>
                  <h3 className="font-display text-[17px] font-bold leading-[1.28] text-[#0B2E59]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-body text-[13px] leading-[1.6] text-[#526982]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 font-body text-[12px] font-semibold text-[#3195E0]">
                  <Calendar className="h-3.5 w-3.5 text-[#C97D03]" aria-hidden="true" />
                  <span>{item.date}</span>
                </div>
              </div>

              {/* Signature corner arrow action tab matching reference */}
              <button
                type="button"
                onClick={() => handleOpenDetails(item.title)}
                aria-label={`En savoir plus sur ${item.title}`}
                className="mt-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center self-end rounded-xl bg-[#F3B428] text-[#0B2E59] transition-colors hover:bg-[#3195E0] hover:text-white sm:absolute sm:bottom-4 sm:right-4 sm:mt-0"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
