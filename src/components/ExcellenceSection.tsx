import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EXCELLENCE_DOMAINS, JURY_CRITERIA } from '../data/content';
import { GoldCurveAccent, GoldStar } from './AfricanMotifs';

interface ExcellenceSectionProps {
  onActionClick: () => void;
}

export const ExcellenceSection: React.FC<ExcellenceSectionProps> = ({ onActionClick }) => {
  return (
    <section
      id="categories"
      aria-label="Catégories et domaines d'excellence"
      className="scroll-mt-20 bg-[#F4F8FC] px-4 pb-20 sm:px-8 sm:pb-24 lg:px-10"
    >
      {/* Signature large rounded gradient showcase card matching World Class Speakers */}
      <div className="iia-gradient-sky-deep relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] px-6 py-16 text-white shadow-[0_28px_60px_-24px_rgba(11,46,89,0.52)] sm:px-10 sm:py-20 lg:px-14">
        {/* Decorative golden curves & stars */}
        <GoldCurveAccent className="pointer-events-none absolute -right-8 -top-2 w-[380px] opacity-95" />
        <GoldCurveAccent className="pointer-events-none absolute -bottom-4 -left-10 w-[360px] rotate-180 opacity-85" />

        <div className="relative z-10 text-center">
          <p className="inline-flex items-center gap-2 font-body text-[12px] font-semibold uppercase tracking-[0.2em] text-[#FDE68A]">
            <GoldStar className="h-3.5 w-3.5 text-[#F3B428]" />
            <span>13 catégories compétitives · 15 distinctions</span>
            <GoldStar className="h-3.5 w-3.5 text-[#F3B428]" />
          </p>

          <h2 className="iia-text-balance mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-white">
            Domaines d’excellence à l’honneur
          </h2>
          <p className="mx-auto mt-3 max-w-[600px] font-body text-[14.5px] leading-[1.6] text-[#DCEBFA]">
            Un palmarès équilibré évalué sur 100 points par un jury indépendant, complété
            par le vote public transparent à hauteur de 30 %.
          </p>
        </div>

        {/* 4x2 Circular Portrait Gallery matching reference grid */}
        <div className="relative z-10 mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {EXCELLENCE_DOMAINS.map((domain) => (
            <div key={domain.id} className="group flex flex-col items-center text-center">
              <div className="relative h-32 w-32 sm:h-36 sm:w-36 lg:h-40 lg:w-40">
                <div className="h-full w-full overflow-hidden rounded-full border-[4px] border-white/95 bg-[#0B2E59] shadow-[0_16px_30px_-14px_rgba(0,0,0,0.5)] transition-transform duration-200 group-hover:scale-[1.03]">
                  <img
                    src={domain.image}
                    alt={domain.label}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 right-1 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#F3B428] text-[#0B2E59] shadow-md"
                >
                  <GoldStar className="h-3.5 w-3.5" />
                </span>
              </div>

              <h3 className="mt-4 font-display text-[15.5px] font-bold text-white">
                {domain.label}
              </h3>
              <p className="mt-0.5 font-body text-[12px] text-[#DCEBFA]/90">
                {domain.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Institutional 100-point Jury Scoring Grid & Official Formula */}
        <div className="relative z-10 mt-14 rounded-2xl border border-white/15 bg-[#081F3D]/45 p-6 backdrop-blur-sm sm:p-8">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FDE68A]">
                Gouvernance &amp; transparence
              </p>
              <h3 className="mt-1 font-display text-[17px] font-bold text-white sm:text-[19px]">
                Grille officielle du jury · 100 points
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F3B428]/45 bg-[#F3B428]/12 px-4 py-1.5 font-body text-[12px] font-medium text-[#FDE68A]">
              <span>Note finale :</span>
              <strong className="font-semibold text-white">70 % jury</strong>
              <span aria-hidden="true">+</span>
              <strong className="font-semibold text-white">30 % vote public</strong>
            </div>
          </div>

          {/* Proportional segmented bar summing to 100 points */}
          <div
            role="img"
            aria-label="Répartition sur 100 points : Réalisations 30, Impact 25, Innovation 20, Régularité 15, Éthique 10"
            className="mt-5 flex h-2.5 w-full overflow-hidden rounded-full bg-white/10"
          >
            {JURY_CRITERIA.map((item, idx) => {
              const barColors = [
                'bg-[#F3B428]',
                'bg-[#3195E0]',
                'bg-[#67B5F0]',
                'bg-[#D99B1C]',
                'bg-[#9FD0F6]',
              ];
              return (
                <div
                  key={item.label}
                  style={{ width: `${item.points}%` }}
                  className={`${barColors[idx % barColors.length]} h-full border-r border-[#081F3D]/60 last:border-r-0`}
                />
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {JURY_CRITERIA.map((item, idx) => {
              const dotColors = [
                'bg-[#F3B428]',
                'bg-[#3195E0]',
                'bg-[#67B5F0]',
                'bg-[#D99B1C]',
                'bg-[#9FD0F6]',
              ];
              return (
                <div
                  key={item.label}
                  className="border-l border-white/12 pl-3.5 first:border-l-0 first:pl-0 lg:first:border-l-0"
                >
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full ${dotColors[idx % dotColors.length]}`}
                    />
                    <span className="font-display text-[20px] font-extrabold leading-none tabular-nums text-[#F3B428]">
                      {item.points}%
                    </span>
                  </div>
                  <p className="mt-1.5 font-body text-[12px] leading-[1.4] text-[#DCEBFA]">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-7 flex justify-center border-t border-white/12 pt-6">
            <button
              type="button"
              onClick={onActionClick}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F3B428] px-7 py-2.5 font-body text-[13.5px] font-semibold text-[#0B2E59] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.4)] transition-colors hover:bg-[#f7c54e]"
            >
              <span>Soumettre un dossier</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
