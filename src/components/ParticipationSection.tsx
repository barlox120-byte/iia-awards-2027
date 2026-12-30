import React from 'react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { PARTICIPATION_ROWS } from '../data/content';
import { GoldStar } from './AfricanMotifs';

interface ParticipationSectionProps {
  onCandidaterClick: () => void;
  onVoterClick: () => void;
}

export const ParticipationSection: React.FC<ParticipationSectionProps> = ({
  onCandidaterClick,
  onVoterClick,
}) => {
  return (
    <section
      id="candidater"
      aria-label="Participer et voter"
      className="scroll-mt-20 bg-white pt-20 sm:pt-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 pb-20 sm:px-8 lg:px-10">
        {/* Top comparison header cards matching reference "Get your Tickets Today!" */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 font-body text-[12px] font-semibold uppercase tracking-[0.18em] text-[#3195E0]">
              <GoldStar className="h-3.5 w-3.5 text-[#F3B428]" />
              <span>Participation transparente</span>
            </p>
            <h2 className="iia-text-balance mt-3 font-display text-[clamp(1.85rem,3.3vw,2.5rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0B2E59]">
              Candidatez ou votez pour vos talents
            </h2>
            <p className="mt-3 font-body text-[14px] leading-[1.65] text-[#526982]">
              La candidature est entièrement gratuite jusqu’au 31 mars 2027. Le vote
              public s’ouvre en mai 2027 dans les cinq pays participants.
            </p>
          </div>

          {/* Card 1: Candidature (Free) */}
          <div className="flex flex-col items-center rounded-2xl border border-[#0B2E59]/12 bg-white px-6 py-7 text-center shadow-[0_14px_34px_-22px_rgba(11,46,89,0.28)]">
            <span className="font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#3195E0]">
              Candidature
            </span>
            <p className="mt-2 font-display text-[32px] font-extrabold leading-none text-[#0B2E59]">
              Gratuit
            </p>
            <span className="mt-1.5 font-body text-[12px] text-[#5E748C]">
              Clôture le 31 mars 2027
            </span>
            <button
              type="button"
              onClick={onCandidaterClick}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#3195E0] px-5 py-2 font-body text-[13px] font-semibold text-white transition-colors hover:bg-[#237ec3]"
            >
              <span>Candidater</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Card 2: Vote Public (Gold highlighted) */}
          <div className="flex flex-col items-center rounded-2xl bg-gradient-to-br from-[#F3B428] to-[#C97D03] px-6 py-7 text-center text-[#0B2E59] shadow-[0_18px_38px_-18px_rgba(201,125,3,0.55)]">
            <span className="font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0B2E59]/85">
              Vote public
            </span>
            <p className="mt-2 font-display text-[32px] font-extrabold leading-none tabular-nums text-[#0B2E59]">
              100 FCFA
            </p>
            <span className="mt-1.5 font-body text-[12px] font-medium text-[#0B2E59]/85">
              Par vote · Mai 2027
            </span>
            <button
              type="button"
              onClick={onVoterClick}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B2E59] px-5 py-2 font-body text-[13px] font-semibold text-white transition-colors hover:bg-[#124682]"
            >
              <span>Soutenir un nominé</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Comparison Table with explicit headers for desktop & mobile clarity */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#0B2E59]/10 bg-white shadow-[0_12px_34px_-24px_rgba(11,46,89,0.22)]">
          <div className="grid grid-cols-[1.5fr_0.75fr_0.75fr] items-center gap-2 border-b border-[#0B2E59]/10 bg-[#F4F8FC] px-4 py-3.5 sm:grid-cols-[1.4fr_0.8fr_0.8fr] sm:gap-4 sm:px-6">
            <span className="font-display text-[12px] font-bold uppercase tracking-[0.1em] text-[#0B2E59]">
              Modalités &amp; garanties
            </span>
            <span className="text-center font-display text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#3195E0] sm:text-[12px]">
              Candidature
            </span>
            <span className="text-center font-display text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#C97D03] sm:text-[12px]">
              Vote public
            </span>
          </div>

          <div className="divide-y divide-[#0B2E59]/8">
            {PARTICIPATION_ROWS.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[1.5fr_0.75fr_0.75fr] items-center gap-2 px-4 py-4 text-[13px] transition-colors hover:bg-[#FAFDFE] sm:grid-cols-[1.4fr_0.8fr_0.8fr] sm:gap-4 sm:px-6 sm:text-[13.5px]"
              >
                <span className="font-body font-medium leading-[1.45] text-[#223952]">
                  {row.label}
                </span>
                <div className="flex justify-center">
                  {row.candidature ? (
                    <span
                      aria-label="Inclus dans la candidature"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#3195E0]/12 text-[#3195E0]"
                    >
                      <Check className="h-4 w-4" />
                    </span>
                  ) : (
                    <Minus className="h-4 w-4 text-[#9FB0C3]" aria-label="Non concerné" />
                  )}
                </div>
                <div className="flex justify-center">
                  {row.vote ? (
                    <span
                      aria-label="Inclus dans le vote public"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F3B428]/20 text-[#C97D03]"
                    >
                      <Check className="h-4 w-4" />
                    </span>
                  ) : (
                    <Minus className="h-4 w-4 text-[#9FB0C3]" aria-label="Non concerné" />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-[#0B2E59]/8 bg-[#F8FBFE] px-4 py-3 text-center font-body text-[12px] text-[#526982] sm:px-6">
            Paiements mobiles et cartes bancaires pris en charge en zone{' '}
            <strong className="font-semibold text-[#0B2E59]">XOF</strong> (Bénin, Sénégal, Côte d’Ivoire, Burkina Faso) et{' '}
            <strong className="font-semibold text-[#0B2E59]">XAF</strong> (Cameroun) · Reçu officiel immédiat.
          </div>
        </div>
      </div>

      {/* Slim prestigious sky-blue to deep-blue horizon divider banner matching reference */}
      <div className="iia-gradient-sky-deep overflow-hidden py-3 text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 font-display text-[12px] font-bold uppercase tracking-[0.2em]">
          <span>Ibiola-Inter Awards 2027</span>
          <GoldStar className="h-3.5 w-3.5 text-[#F3B428]" />
          <span>Cotonou, Bénin</span>
          <GoldStar className="h-3.5 w-3.5 text-[#F3B428]" />
          <span>5 pays d’excellence</span>
          <GoldStar className="hidden h-3.5 w-3.5 text-[#F3B428] sm:inline-block" />
          <span className="hidden sm:inline">26 juin 2027</span>
        </div>
      </div>
    </section>
  );
};
