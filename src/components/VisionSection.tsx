import React from 'react';
import { ArrowRight, Award, Globe2, Trophy, Users } from 'lucide-react';
import { GOLDEN_TROPHY_IMAGE, TALENT_PORTRAITS } from '../data/content';
import { AfricaSilhouette, GoldStar } from './AfricanMotifs';

export const VisionSection: React.FC = () => {
  const highlights = [
    {
      icon: Globe2,
      title: '5 pays représentés',
      detail: 'Bénin, Sénégal, Côte d’Ivoire, Cameroun, Burkina Faso',
    },
    {
      icon: Trophy,
      title: '13 catégories compétitives',
      detail: 'Sélection rigoureuse ouverte aux talents africains',
    },
    {
      icon: Award,
      title: '15 distinctions honorifiques',
      detail: 'Hommages solennels aux parcours d’impact',
    },
    {
      icon: Users,
      title: '1 million de portée visée',
      detail: 'Rayonnement médiatique et numérique régional',
    },
  ];

  return (
    <section
      id="iia"
      aria-label="À propos des IBIOLA-INTER AWARDS"
      className="relative scroll-mt-20 overflow-hidden bg-white py-20 sm:py-24"
    >
      {/* Discreet Africa silhouette on the right background */}
      <AfricaSilhouette
        className="pointer-events-none absolute -right-12 bottom-6 hidden h-[360px] w-auto text-[#3195E0]/[0.16] lg:block"
      />

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        {/* LEFT: 2x2 Rounded Collage matching reference with central gold/white emblem */}
        <div className="relative mx-auto w-full max-w-[540px]">
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl border border-[#0B2E59]/8 bg-[#EEF4FA] shadow-[0_14px_30px_-18px_rgba(11,46,89,0.28)]">
              <img
                src={TALENT_PORTRAITS[1]}
                alt="Talent distingué des IBIOLA-INTER AWARDS"
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#0B2E59]/8 bg-[#EEF4FA] shadow-[0_14px_30px_-18px_rgba(11,46,89,0.28)] sm:translate-y-4">
              <img
                src={GOLDEN_TROPHY_IMAGE}
                alt="Trophée officiel doré des IBIOLA-INTER AWARDS"
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#0B2E59]/8 bg-[#EEF4FA] shadow-[0_14px_30px_-18px_rgba(11,46,89,0.28)] sm:-translate-y-2">
              <img
                src={TALENT_PORTRAITS[4]}
                alt="Cérémonie de gala à Cotonou"
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#0B2E59]/8 bg-[#EEF4FA] shadow-[0_14px_30px_-18px_rgba(11,46,89,0.28)] sm:translate-y-2">
              <img
                src={TALENT_PORTRAITS[7]}
                alt="Portrait de lauréat potentiel"
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Centered overlapping circular medallion matching reference */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-[5px] border-white bg-gradient-to-br from-[#3195E0] to-[#0B2E59] text-center text-white shadow-[0_18px_36px_-10px_rgba(11,46,89,0.45)] sm:h-28 sm:w-28">
            <GoldStar className="h-4 w-4 text-[#F3B428]" />
            <span className="mt-1 font-display text-[17px] font-extrabold leading-none">
              2027
            </span>
            <span className="mt-0.5 font-body text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#FDE68A]">
              1re édition
            </span>
          </div>
        </div>

        {/* RIGHT: Prestige Copy + 2x2 Key Pillars + CTA */}
        <div>
          <p className="inline-flex items-center gap-2 font-body text-[12px] font-semibold uppercase tracking-[0.18em] text-[#3195E0]">
            <GoldStar className="h-3.5 w-3.5 text-[#F3B428]" />
            <span>À propos du IIA</span>
          </p>

          <h2 className="iia-text-balance mt-3 font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#0B2E59]">
            Une grande scène pour l’excellence africaine
          </h2>

          <p className="mt-4 font-body text-[15px] leading-[1.7] text-[#455B75]">
            Organisée par IBILOLA-INTER à Cotonou le 26 juin 2027, la première édition
            des IBIOLA-INTER AWARDS réunit les bâtisseurs, créateurs et leaders qui
            transforment durablement l’Afrique de l’Ouest et Centrale.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-xl border border-[#0B2E59]/7 bg-[#FAFDFE] p-3.5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3195E0]/12 text-[#3195E0]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[14px] font-bold text-[#0B2E59]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 font-body text-[12.5px] leading-[1.45] text-[#5B7088]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#0B2E59]/10 pt-6">
            <a
              href="#ceremonie"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B2E59] px-6 py-2.5 font-body text-[13.5px] font-semibold text-white transition-colors hover:bg-[#124682]"
            >
              <span>Découvrir le calendrier</span>
              <ArrowRight className="h-4 w-4 text-[#F3B428] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <span className="font-body text-[12px] font-medium text-[#5A7088]">
              IBILOLA-INTER · Protocole indépendant &amp; conforme APDP
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
