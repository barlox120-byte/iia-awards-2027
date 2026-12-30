import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  ChevronRight,
  Globe,
  Menu,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  IIA_LOGO_HORIZONTAL,
  NAV_ITEMS,
  PARTICIPATING_COUNTRY_NAMES,
  TALENT_PORTRAITS,
} from '../data/content';
import { GALA_TARGET_MS, getCountdownParts, padTwo } from '../utils/countdown';
import { AfricaSilhouette, GoldStar } from './AfricanMotifs';

interface HeaderAndHeroProps {
  activeSection: string;
  onContactClick: () => void;
}

const HERO_FAN_CARDS = [
  {
    id: 'culture',
    label: 'Culture & Arts',
    tag: 'Catégorie',
    image: TALENT_PORTRAITS[4],
    alt: 'Talents de la catégorie Culture et Arts',
  },
  {
    id: 'entrepreneuriat',
    label: 'Entrepreneuriat',
    tag: 'Catégorie',
    image: TALENT_PORTRAITS[0],
    alt: 'Talents de la catégorie Entrepreneuriat',
  },
  {
    id: 'leadership',
    label: 'Leadership · 2027',
    tag: 'Excellence',
    image: TALENT_PORTRAITS[1],
    alt: 'Portrait de prestige de la 1re édition des IBIOLA-INTER AWARDS',
  },
  {
    id: 'gala',
    label: 'Gala & Prestige',
    tag: '26 juin',
    image: TALENT_PORTRAITS[2],
    alt: 'Soirée de gala et distinction honorifique',
  },
  {
    id: 'innovation',
    label: 'Innovation',
    tag: 'Impact',
    image: TALENT_PORTRAITS[3],
    alt: 'Talents de la catégorie Innovation et Impact',
  },
];

export const HeaderAndHero: React.FC<HeaderAndHeroProps> = ({
  activeSection,
  onContactClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const parts = getCountdownParts(nowMs, GALA_TARGET_MS);

  return (
    <div id="top" className="w-full bg-white text-[#0F1F33]">
      {/* Floating Rounded-Rectangle 3-zone Top Bar: [Brand] — [5 concise links] — [1 primary CTA] */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6 lg:px-8">
        <div
          className={`pointer-events-auto mx-auto flex h-[66px] max-w-[1220px] items-center justify-between gap-6 rounded-2xl border px-4 backdrop-blur-md transition-all duration-200 sm:h-[70px] sm:px-6 ${
            scrolled
              ? 'border-[#3195E0]/25 bg-white/98 shadow-[0_18px_40px_-14px_rgba(11,46,89,0.24)]'
              : 'border-[#0B2E59]/10 bg-white/95 shadow-[0_12px_32px_-16px_rgba(11,46,89,0.2)]'
          }`}
        >
          {/* Zone 1: Brand mark */}
          <a
            href="#top"
            className="flex shrink-0 items-center rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3195E0]"
          >
            <img
              src={IIA_LOGO_HORIZONTAL}
              alt="IBIOLA-INTER AWARDS"
              className="h-7 w-auto object-contain sm:h-8"
            />
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 font-body text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EEF6FD] text-[#0B2E59]'
                      : 'text-[#334A63] hover:bg-[#F4F8FC] hover:text-[#3195E0]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA (+ mobile menu button) */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl bg-[#F3B428] px-5 py-2 font-body text-[13px] font-semibold text-[#0B2E59] shadow-[0_8px_18px_-10px_rgba(201,125,3,0.65)] transition-colors hover:bg-[#f7c54e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3195E0] focus-visible:ring-offset-2"
            >
              Candidater
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#0B2E59]/15 bg-[#F6F9FD] text-[#0B2E59] transition-colors hover:border-[#3195E0] hover:text-[#3195E0] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Floating Rounded-Rectangle Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menu mobile"
            className="pointer-events-auto mx-auto mt-2.5 max-w-[1220px] rounded-2xl border border-[#0B2E59]/12 bg-white/98 p-3 shadow-[0_22px_44px_-16px_rgba(11,46,89,0.3)] backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const id = item.href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-4 py-2.5 font-body text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEF6FD] text-[#0B2E59]'
                        : 'text-[#334A63] hover:bg-[#F4F8FC] hover:text-[#3195E0]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* === BRIGHT CENTERED HERO WITH ARCHITECTURAL SIDE CURVES & FANNED 5-CARD DECK === */}
      <section className="relative bg-white pt-24 sm:pt-28 lg:pt-30">
        {/* Subtle centered editorial grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[linear-gradient(to_right,rgba(49,149,224,0.13)_1px,transparent_1px),linear-gradient(to_bottom,rgba(49,149,224,0.13)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_66%_64%_at_50%_40%,#000_42%,transparent_100%)]"
        />

        {/* Soft sky-blue architectural side arches echoing reference frame */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        >
          {/* Left soft blue curve wing */}
          <path
            d="M0 0H185C108 165 88 395 142 760H0V0Z"
            fill="#DCECFB"
          />
          <path
            d="M185 0C108 165 88 395 142 760"
            stroke="#3195E0"
            strokeOpacity="0.58"
            strokeWidth="2"
          />
          <path
            d="M0 0H148C104 56 58 102 0 132V0Z"
            fill="#3195E0"
            fillOpacity="0.55"
          />
          {/* Right soft blue curve wing */}
          <path
            d="M1440 0H1255C1332 165 1352 395 1298 760H1440V0Z"
            fill="#DCECFB"
          />
          <path
            d="M1255 0C1332 165 1352 395 1298 760"
            stroke="#3195E0"
            strokeOpacity="0.58"
            strokeWidth="2"
          />
          <path
            d="M1440 0H1292C1336 56 1382 102 1440 132V0Z"
            fill="#F3B428"
            fillOpacity="0.62"
          />
        </svg>

        {/* Discreet African continent silhouette watermark */}
        <AfricaSilhouette
          className="pointer-events-none absolute left-1/2 top-20 h-[360px] w-auto -translate-x-1/2 text-[#3195E0]/[0.13]"
        />

        {/* Soft glowing sky & gold bottom base ambient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(56%_92%_at_50%_100%,rgba(49,149,224,0.28)_0%,rgba(243,180,40,0.2)_48%,transparent_80%)]"
        />

        {/* Centered Editorial Copy */}
        <div className="relative z-10 mx-auto max-w-[960px] px-5 text-center sm:px-8">
          {/* Eyebrow prestige pill */}
          <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#0B2E59]/12 bg-white px-4 py-1.5 font-body text-[12px] font-medium text-[#0B2E59] shadow-[0_8px_22px_-12px_rgba(11,46,89,0.22)]">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#EEF6FD] text-[#3195E0]">
              <GoldStar className="h-2.5 w-2.5 text-[#F3B428]" />
            </span>
            <span>1re édition · 26 juin 2027 · Cotonou</span>
          </div>

          {/* Expressive Two-Line Prestige Headline */}
          <h1 className="iia-text-balance mt-6">
            <span className="block font-serif-editorial text-[clamp(2.25rem,5.2vw,4.15rem)] font-semibold italic leading-[1.08] tracking-[-0.015em] text-[#3195E0]">
              Célébrer l’excellence africaine
            </span>
            <span className="mt-1.5 block font-display text-[clamp(1.95rem,4.4vw,3.45rem)] font-extrabold leading-[1.08] tracking-[-0.028em] text-[#0B2E59]">
              Ibiola-Inter Awards{' '}
              <span className="text-[#C97D03]">2027</span>
            </span>
          </h1>

          {/* Concise Subtitle */}
          <p className="mx-auto mt-4 max-w-[540px] font-body text-[14.5px] leading-[1.6] text-[#4C647E] sm:text-[15.5px]">
            La cérémonie panafricaine dédiée aux talents, aux leaders et aux
            initiatives d’impact à travers cinq pays.
          </p>

          {/* Dual Centered CTA Pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onContactClick}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#3195E0] px-7 py-3 font-body text-[13.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(49,149,224,0.62)] transition-all hover:bg-[#237ec3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2E59] focus-visible:ring-offset-2"
            >
              <span>Déposer une candidature</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <a
              href="#categories"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#0B2E59]/18 bg-white px-6 py-3 font-body text-[13.5px] font-semibold text-[#0B2E59] shadow-[0_8px_20px_-14px_rgba(11,46,89,0.22)] transition-all hover:border-[#F3B428] hover:bg-[#FFFDF5]"
            >
              <span>Voir les catégories</span>
              <ChevronRight
                className="h-4 w-4 text-[#C97D03] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Minimal Official 5 Participating Countries Row (mirrors logo row cleanly with zero fake logos) */}
          <div
            aria-label="Cinq pays participants"
            className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:mt-8 sm:gap-x-7"
          >
            {PARTICIPATING_COUNTRY_NAMES.map((country, idx) => (
              <React.Fragment key={country}>
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#647B93] sm:text-[12px]">
                  {country}
                </span>
                {idx < PARTICIPATING_COUNTRY_NAMES.length - 1 && (
                  <GoldStar
                    className="hidden h-2.5 w-2.5 text-[#F3B428]/80 sm:block"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* === FANNED 5-CARD PORTRAIT SHOWCASE DECK (mirrors reference centerpiece) === */}
        <div className="relative z-10 mx-auto mt-6 max-w-[1220px] px-3 pb-2 sm:mt-8 sm:px-6 lg:mt-9">
          {/* Floating Prestige Micro-Badge Pills & Tilted Icon Tiles (Desktop/Tablet) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[5%] top-2 z-30 hidden items-center gap-2 rounded-full border border-[#0B2E59]/10 bg-white py-1.5 pl-1.5 pr-3.5 shadow-[0_14px_30px_-14px_rgba(11,46,89,0.28)] lg:flex"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3195E0] text-white">
              <Trophy className="h-3.5 w-3.5 text-[#F3B428]" />
            </span>
            <span className="font-body text-[11.5px] font-semibold text-[#0B2E59]">
              13 catégories
            </span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[5%] top-2 z-30 hidden items-center gap-2 rounded-full border border-[#0B2E59]/10 bg-white py-1.5 pl-1.5 pr-3.5 shadow-[0_14px_30px_-14px_rgba(11,46,89,0.28)] lg:flex"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0B2E59] text-[#F3B428]">
              <Award className="h-3.5 w-3.5" />
            </span>
            <span className="font-body text-[11.5px] font-semibold text-[#0B2E59]">
              15 distinctions
            </span>
          </div>

          {/* Tilted Icon Tiles flanking the fanned cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[11%] top-14 z-20 hidden h-12 w-12 -rotate-12 items-center justify-center rounded-2xl bg-[#0B2E59] text-[#F3B428] shadow-[0_16px_30px_-12px_rgba(11,46,89,0.5)] lg:flex"
          >
            <Trophy className="h-6 w-6" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[11%] top-12 z-20 hidden h-12 w-12 rotate-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F3B428] to-[#C97D03] text-[#0B2E59] shadow-[0_16px_30px_-12px_rgba(201,125,3,0.5)] lg:flex"
          >
            <Sparkles className="h-6 w-6" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-[23%] z-30 hidden h-10 w-10 -rotate-6 items-center justify-center rounded-xl border border-[#0B2E59]/10 bg-white text-[#F3B428] shadow-[0_12px_26px_-10px_rgba(11,46,89,0.3)] md:flex"
          >
            <GoldStar className="h-5 w-5" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-[23%] z-30 hidden h-10 w-10 rotate-6 items-center justify-center rounded-xl border border-[#0B2E59]/10 bg-white text-[#3195E0] shadow-[0_12px_26px_-10px_rgba(11,46,89,0.3)] md:flex"
          >
            <Globe className="h-5 w-5" />
          </div>

          {/* 5 Fanned Cards Container */}
          <div className="relative isolate mx-auto flex items-end justify-center pt-4 sm:pt-6">
            {/* Outer Left */}
            <div className="relative z-0 hidden w-[188px] shrink-0 translate-y-8 -rotate-12 overflow-hidden rounded-[22px] border border-[#0B2E59]/18 bg-white p-2 shadow-[0_18px_36px_-18px_rgba(11,46,89,0.34)] lg:block lg:-mr-10">
              <div className="mb-1.5 flex items-center justify-between rounded-xl bg-[#F1F6FC] px-2.5 py-1">
                <span className="font-body text-[10.5px] font-semibold text-[#0B2E59]">
                  {HERO_FAN_CARDS[0].label}
                </span>
                <GoldStar className="h-3 w-3 text-[#F3B428]" />
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-[16px] bg-[#0B2E59]">
                <img
                  src={HERO_FAN_CARDS[0].image}
                  alt={HERO_FAN_CARDS[0].alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Inner Left */}
            <div className="relative z-10 -mr-8 w-[124px] shrink-0 translate-y-5 -rotate-6 overflow-hidden rounded-[20px] border border-[#3195E0]/30 bg-white p-1.5 shadow-[0_20px_40px_-18px_rgba(11,46,89,0.34)] sm:-mr-8 sm:w-[196px] sm:rounded-[24px] sm:p-2 lg:w-[218px]">
              <div className="mb-1.5 flex items-center justify-between rounded-xl bg-[#EEF6FD] px-2 py-1 sm:px-2.5">
                <span className="truncate font-body text-[9px] font-semibold text-[#0B2E59] sm:text-[11px]">
                  {HERO_FAN_CARDS[1].label}
                </span>
                <span className="hidden rounded-full bg-[#3195E0] px-1.5 py-0.5 font-body text-[8.5px] font-semibold text-white sm:inline">
                  {HERO_FAN_CARDS[1].tag}
                </span>
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-[14px] bg-[#0B2E59] sm:rounded-[18px]">
                <img
                  src={HERO_FAN_CARDS[1].image}
                  alt={HERO_FAN_CARDS[1].alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Center Spotlight Card */}
            <div className="relative z-20 w-[178px] shrink-0 overflow-hidden rounded-[26px] bg-gradient-to-b from-[#3195E0] via-[#1B67B2] to-[#0B2E59] p-2 shadow-[0_24px_50px_-18px_rgba(11,46,89,0.45)] sm:w-[248px] sm:rounded-[30px] sm:p-3 lg:w-[282px]">
              <div className="mb-2 flex items-center justify-between gap-1 px-1">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F3B428] text-[#0B2E59]">
                    <GoldStar className="h-3 w-3" />
                  </span>
                  <span className="truncate whitespace-nowrap font-display text-[10.5px] font-bold text-white sm:text-[12px]">
                    Leadership
                    <span className="hidden sm:inline"> · 2027</span>
                  </span>
                </div>
                <span className="shrink-0 rounded-full bg-white/20 px-1.5 py-0.5 font-body text-[8.5px] font-semibold text-[#FFE08A] sm:px-2 sm:text-[10px]">
                  <span className="sm:hidden">2027</span>
                  <span className="hidden sm:inline">{HERO_FAN_CARDS[2].tag}</span>
                </span>
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-[18px] bg-[#081F3D] ring-2 ring-white/80 sm:rounded-[22px]">
                <img
                  src={HERO_FAN_CARDS[2].image}
                  alt={HERO_FAN_CARDS[2].alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
                {/* Floating sparkle gold stars echoing reference center card */}
                <GoldStar className="pointer-events-none absolute left-2.5 top-3 h-4 w-4 text-[#F3B428] drop-shadow-sm sm:h-5 sm:w-5" />
                <GoldStar className="pointer-events-none absolute bottom-3.5 right-2.5 h-3.5 w-3.5 text-[#F3B428] drop-shadow-sm sm:h-4 sm:w-4" />
              </div>
            </div>

            {/* Inner Right */}
            <div className="relative z-10 -ml-8 w-[124px] shrink-0 translate-y-5 rotate-6 overflow-hidden rounded-[20px] border border-[#F3B428]/45 bg-white p-1.5 shadow-[0_20px_40px_-18px_rgba(11,46,89,0.34)] sm:-ml-8 sm:w-[196px] sm:rounded-[24px] sm:p-2 lg:w-[218px]">
              <div className="mb-1.5 flex items-center justify-end rounded-xl bg-[#FFF8E6] px-2 py-1 sm:justify-between sm:px-2.5">
                <span className="truncate font-body text-[9px] font-semibold text-[#0B2E59] sm:text-[11px]">
                  {HERO_FAN_CARDS[3].label}
                </span>
                <span className="hidden rounded-full bg-[#F3B428] px-1.5 py-0.5 font-body text-[8.5px] font-semibold text-[#0B2E59] sm:inline">
                  {HERO_FAN_CARDS[3].tag}
                </span>
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-[14px] bg-[#0B2E59] sm:rounded-[18px]">
                <img
                  src={HERO_FAN_CARDS[3].image}
                  alt={HERO_FAN_CARDS[3].alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Outer Right */}
            <div className="relative z-0 hidden w-[188px] shrink-0 translate-y-8 rotate-12 overflow-hidden rounded-[22px] border border-[#0B2E59]/18 bg-white p-2 shadow-[0_18px_36px_-18px_rgba(11,46,89,0.34)] lg:block lg:-ml-10">
              <div className="mb-1.5 flex items-center justify-between rounded-xl bg-[#F1F6FC] px-2.5 py-1">
                <span className="font-body text-[10.5px] font-semibold text-[#0B2E59]">
                  {HERO_FAN_CARDS[4].label}
                </span>
                <GoldStar className="h-3 w-3 text-[#3195E0]" />
              </div>
              <div className="aspect-[3/4] overflow-hidden rounded-[16px] bg-[#0B2E59]">
                <img
                  src={HERO_FAN_CARDS[4].image}
                  alt={HERO_FAN_CARDS[4].alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === CLEAN WHITE COUNTDOWN STRIP directly beneath Hero === */}
      <section
        aria-label="Compte à rebours jusqu'au 26 juin 2027"
        className="relative z-20 border-y border-[#0B2E59]/10 bg-white"
      >
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 px-5 py-8 sm:px-8 md:flex-row lg:px-10">
          <div className="text-center md:text-left">
            <p className="font-display text-[20px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#0B2E59] sm:text-[23px]">
              Ne manquez pas le grand rendez-vous{' '}
              <span className="text-[#3195E0]">2027</span>
            </p>
            <p className="mt-1 font-body text-[13px] font-medium text-[#526982]">
              Clôture des candidatures le 31 mars 2027 · Vote public en mai 2027
            </p>
          </div>

          <div
            role="timer"
            aria-live="off"
            aria-label={`${parts.days} jours, ${parts.hours} heures, ${parts.minutes} minutes, ${parts.seconds} secondes restantes`}
            className="grid grid-cols-4 divide-x divide-[#0B2E59]/12 text-center"
          >
            {[
              { value: String(parts.days), label: 'Jours', accent: true },
              { value: padTwo(parts.hours), label: 'Heures' },
              { value: padTwo(parts.minutes), label: 'Minutes' },
              { value: padTwo(parts.seconds), label: 'Secondes' },
            ].map((cell) => (
              <div key={cell.label} className="px-4 sm:px-7">
                <span
                  className={`block font-display text-[clamp(1.7rem,3.4vw,2.6rem)] font-extrabold leading-none tabular-nums ${
                    cell.accent ? 'text-[#C97D03]' : 'text-[#0B2E59]'
                  }`}
                >
                  {cell.value}
                </span>
                <span className="mt-1.5 block font-body text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#3195E0]">
                  {cell.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
