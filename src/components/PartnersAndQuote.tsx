import React from 'react';
import { ArrowRight, Quote } from 'lucide-react';
import {
  GALLERY_STRIP,
  OFFICIAL_STATS,
  PARTNER_SLOTS,
  TALENT_PORTRAITS,
} from '../data/content';
import { AfricaSilhouette, GoldStar } from './AfricanMotifs';

interface PartnersAndQuoteProps {
  onPartnerClick: () => void;
}

export const PartnersAndQuote: React.FC<PartnersAndQuoteProps> = ({
  onPartnerClick,
}) => {
  return (
    <>
      {/* === PARTNERS BAND matching reference "Our Platinum Sponsors" === */}
      <section
        id="partenaires"
        aria-label="Sponsors et partenaires"
        className="scroll-mt-20 bg-white pt-20 sm:pt-24"
      >
        <div className="mx-auto max-w-[1280px] px-5 pb-16 text-center sm:px-8 lg:px-10">
          <p className="inline-flex items-center gap-2 font-body text-[12px] font-semibold uppercase tracking-[0.18em] text-[#3195E0]">
            <GoldStar className="h-3.5 w-3.5 text-[#F3B428]" />
            <span>Sponsors &amp; Partenaires</span>
            <GoldStar className="h-3.5 w-3.5 text-[#F3B428]" />
          </p>

          <h2 className="iia-text-balance mt-3 font-display text-[clamp(1.85rem,3.3vw,2.5rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#0B2E59]">
            Nos espaces partenaires ouverts
          </h2>

          <p className="mx-auto mt-3 max-w-[580px] font-body text-[14px] leading-[1.6] text-[#526982]">
            Associez votre institution ou votre marque à une vitrine panafricaine visant
            un million de portée numérique cumulée.
          </p>

          {/* 4 clean open partner tiers (zero fabricated logos) */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNER_SLOTS.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={onPartnerClick}
                className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border px-6 py-8 text-center transition-all duration-200 hover:-translate-y-0.5 ${
                  slot.id === 'officiel'
                    ? 'border-[#F3B428] bg-[#FFFDF5] shadow-[0_14px_30px_-20px_rgba(201,125,3,0.45)]'
                    : 'border-dashed border-[#0B2E59]/18 bg-[#F8FBFE] hover:border-[#3195E0]'
                }`}
              >
                <span
                  className={`inline-flex h-11 min-w-11 items-center justify-center rounded-xl px-3 font-display text-[12px] font-extrabold tracking-[0.14em] ${
                    slot.id === 'officiel'
                      ? 'bg-[#F3B428] text-[#0B2E59]'
                      : 'bg-[#0B2E59] text-[#F3B428]'
                  }`}
                >
                  {slot.monogram}
                </span>
                <span className="mt-4 font-display text-[15.5px] font-bold text-[#0B2E59]">
                  {slot.tier}
                </span>
                <span className="mt-1 font-body text-[12px] text-[#5A7088]">
                  {slot.subtitle}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-9">
            <button
              type="button"
              onClick={onPartnerClick}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#3195E0] bg-white px-6 py-2.5 font-body text-[13.5px] font-semibold text-[#0B2E59] transition-colors hover:bg-[#3195E0] hover:text-white"
            >
              <span>Demander le dossier partenaire</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Edge-to-edge 4-Photo Gala Strip matching reference */}
        <div className="grid grid-cols-2 md:grid-cols-4">
          {GALLERY_STRIP.map((photo) => (
            <div key={photo.alt} className="aspect-[4/3] overflow-hidden bg-[#0B2E59]">
              <img
                src={photo.src}
                alt={photo.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* === PRESTIGIOUS EDITORIAL QUOTE BAND matching reference testimonial layout === */}
      <section
        aria-label="Vision et transparence du palmarès"
        className="relative overflow-hidden bg-white py-20 sm:py-24"
      >
        <AfricaSilhouette
          className="pointer-events-none absolute right-6 top-8 hidden h-[290px] w-auto text-[#F3B428]/[0.22] lg:block"
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[260px_1fr] lg:gap-14">
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <p className="font-display text-[22px] font-extrabold leading-[1.2] text-[#0B2E59]">
                Excellence &amp; <span className="text-[#3195E0]">équité</span>
              </p>
              <div className="mt-5 h-36 w-36 overflow-hidden rounded-full border-4 border-[#F3B428]/60 bg-[#EAF2FA] shadow-lg sm:h-40 sm:w-40">
                <img
                  src={TALENT_PORTRAITS[2]}
                  alt="Ambassadrice des IBIOLA-INTER AWARDS"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="relative rounded-2xl bg-[#F6F9FD] p-8 sm:p-10">
              <Quote
                className="h-9 w-9 text-[#F3B428]"
                aria-hidden="true"
              />
              <blockquote className="mt-3 font-serif-editorial text-[clamp(1.25rem,2.4vw,1.75rem)] italic leading-[1.5] text-[#0B2E59]">
                « Célébrer les talents, honorer les impacts et bâtir l’avenir ensemble.
                Chaque lauréat est distingué par une formule transparente : 70 % jury
                indépendant et 30 % vote du public. »
              </blockquote>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B2E59]/10 pt-5">
                <div>
                  <p className="font-display text-[14px] font-bold text-[#0B2E59]">
                    IBIOLA-INTER · Comité d’organisation
                  </p>
                  <p className="font-body text-[12px] text-[#526982]">
                    Cotonou, Bénin · 1re édition officielle 2027
                  </p>
                </div>
                <div className="flex items-center gap-1 text-[#F3B428]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <GoldStar key={i} className="h-4 w-4" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === SKY-BLUE TO DEEP-BLUE 4-METRIC BAR matching reference === */}
      <section
        aria-label="Chiffres clés de la 1re édition"
        className="iia-gradient-sky-deep text-white"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 divide-x divide-white/15 px-5 py-10 sm:grid-cols-4 sm:px-8 lg:px-10">
          {OFFICIAL_STATS.map((stat) => (
            <div key={stat.label} className="px-4 py-4 text-center sm:py-2">
              <span className="block font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-none tabular-nums text-[#F3B428]">
                {stat.value}
              </span>
              <span className="mt-2 block font-body text-[12.5px] font-medium text-[#E5F2FC]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
