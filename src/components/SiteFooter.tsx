import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import {
  IIA_LOGO_VERTICAL,
  NAV_ITEMS,
  PARTICIPATING_COUNTRY_NAMES,
  WHATSAPP_BASE,
} from '../data/content';
import { AfricaSilhouette, GoldStar } from './AfricanMotifs';

interface SiteFooterProps {
  onPartnerClick: () => void;
  onCandidaterClick?: () => void;
}

const QUICK_LINKS = [
  ...NAV_ITEMS,
  { label: 'Contact', href: '#contact' },
];

export const SiteFooter: React.FC<SiteFooterProps> = ({
  onPartnerClick,
  onCandidaterClick,
}) => {
  const handleCandidater = onCandidaterClick ?? onPartnerClick;
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!validEmail) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    setError('');
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <footer
      id="contact"
      aria-label="Pied de page et contact"
      className="relative scroll-mt-20 overflow-x-clip bg-[#F2F7FC] pt-14 sm:pt-16"
    >
      {/* Compact Newsletter Header inside the light curved transition band */}
      <div className="mx-auto max-w-[1160px] px-5 pb-24 sm:px-8 sm:pb-28 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
          <div>
            <p className="inline-flex items-center gap-2 font-body text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[#3195E0]">
              <GoldStar className="h-3.5 w-3.5 text-[#F3B428]" />
              <span>Lettre d’information</span>
            </p>
            <h2 className="mt-1.5 font-display text-[clamp(1.45rem,2.5vw,1.95rem)] font-extrabold tracking-[-0.02em] text-[#0B2E59]">
              Restez informé de l’édition 2027
            </h2>
          </div>

          <div className="w-full max-w-[460px]">
            {submittedEmail ? (
              <div
                role="status"
                className="flex items-center gap-3 rounded-2xl border border-[#3195E0]/35 bg-white px-5 py-3.5 text-left font-body text-[13.5px] text-[#0B2E59] shadow-[0_10px_28px_-16px_rgba(11,46,89,0.22)]"
              >
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#C97D03]"
                  aria-hidden="true"
                />
                <span>
                  Merci ! <strong className="font-semibold">{submittedEmail}</strong> est
                  inscrit pour le rappel d’ouverture.
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="iia-newsletter-email" className="sr-only">
                    Votre adresse e-mail
                  </label>
                  <div className="relative flex-1">
                    <Mail
                      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3195E0]"
                      aria-hidden="true"
                    />
                    <input
                      id="iia-newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="votre@email.com"
                      className="w-full rounded-full border border-[#0B2E59]/15 bg-white py-3 pl-11 pr-4 font-body text-[13.5px] text-[#0B2E59] shadow-[0_8px_22px_-16px_rgba(11,46,89,0.3)] placeholder:text-[#738CA8] focus:border-[#3195E0] focus:outline-none focus:ring-2 focus:ring-[#3195E0]/30"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B2E59] px-6 py-3 font-body text-[13.5px] font-semibold text-white transition-colors hover:bg-[#124682]"
                  >
                    <span>S’inscrire</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#F3B428] transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
                {error && (
                  <p
                    role="alert"
                    className="mt-2 font-body text-[12px] font-medium text-[#B45309]"
                  >
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Rounded Deep-Blue Topographic Footer Card matching reference architecture */}
      <div className="mx-auto w-full max-w-[1400px] sm:px-4 lg:px-6">
        <div className="relative rounded-t-[44px] bg-gradient-to-b from-[#0B2E59] via-[#092447] to-[#061830] px-6 pb-10 pt-20 text-white shadow-[0_-24px_60px_-32px_rgba(11,46,89,0.45)] sm:rounded-t-[64px] sm:px-10 sm:pb-12 sm:pt-24 lg:rounded-t-[76px] lg:px-14">
          {/* Topographic Contour Lines + Discreet African Silhouette */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[44px] sm:rounded-t-[64px] lg:rounded-t-[76px]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1400 500"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
              className="h-full w-full"
            >
              <g stroke="#3195E0" strokeOpacity="0.32" strokeWidth="1.6">
                <path d="M-80 390C90 340 160 220 310 190C460 160 510 50 710 40C910 30 980 140 1160 120C1310 104 1390 190 1490 165" />
                <path d="M-100 320C50 260 130 140 270 110C410 80 480 -10 660 -15" />
                <path d="M-60 460C110 420 210 300 360 270C510 240 590 130 780 125C970 120 1060 225 1230 205C1360 190 1430 250 1510 230" />
                <path d="M120 530C260 430 350 360 520 345C690 330 770 255 950 265C1130 275 1210 355 1380 330" />
                <path d="M-40 160C80 130 130 60 220 45C310 30 380 85 350 175C320 265 180 285 95 245C10 205 -20 170 -40 160Z" />
                <path d="M980 340C1070 285 1210 275 1295 335C1380 395 1350 485 1220 495C1090 505 940 445 980 340Z" />
              </g>
              <g stroke="#F3B428" strokeOpacity="0.4" strokeWidth="1.5">
                <path d="M-40 420C150 360 260 235 445 215C630 195 750 85 965 95C1150 104 1270 185 1440 130" />
                <path d="M40 495C210 445 340 330 560 315C780 300 910 215 1135 235C1295 250 1380 310 1480 285" />
              </g>
              <g stroke="#3195E0" strokeOpacity="0.2" strokeWidth="1.2">
                <ellipse cx="1180" cy="400" rx="220" ry="125" />
                <ellipse cx="1180" cy="400" rx="150" ry="82" />
                <ellipse cx="190" cy="145" rx="140" ry="82" />
              </g>
            </svg>

            <AfricaSilhouette className="absolute -bottom-8 left-1/2 h-[320px] w-auto -translate-x-1/2 text-[#3195E0]/[0.15]" />
          </div>

          {/* Centered Floating Emblem Straddling the Top Curved Edge */}
          <a
            href="#top"
            aria-label="Retour en haut — IBIOLA-INTER AWARDS"
            className="absolute left-1/2 top-0 z-20 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white p-2 shadow-[0_20px_44px_-14px_rgba(6,24,48,0.65)] ring-[3px] ring-[#F3B428] transition-transform duration-300 hover:scale-[1.04] sm:h-32 sm:w-32 sm:p-2.5"
          >
            <img
              src={IIA_LOGO_VERTICAL}
              alt="IBIOLA-INTER AWARDS"
              className="h-full w-full object-contain"
            />
          </a>

          {/* Golden accent stars flanking top arch */}
          <GoldStar className="pointer-events-none absolute left-10 top-10 hidden h-4 w-4 text-[#F3B428]/95 sm:block" />
          <GoldStar className="pointer-events-none absolute right-10 top-10 hidden h-4 w-4 text-[#F3B428]/95 sm:block" />

          {/* Main 3-Column Symmetric Footer Body */}
          <div className="relative z-10 grid grid-cols-1 items-end gap-12 pt-4 sm:pt-2 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
            {/* LEFT: Contact + Official Links + Edition Badge */}
            <div className="order-2 flex flex-col gap-6 text-center sm:text-left lg:order-1">
              <div>
                <h3 className="font-display text-[17px] font-bold text-[#F3B428]">
                  Contact
                </h3>
                <div className="mt-3.5 grid grid-cols-1 gap-6 sm:grid-cols-[1.2fr_0.9fr]">
                  <address className="space-y-1 not-italic font-body text-[13.5px] leading-[1.6] text-[#DCE9F7]">
                    <p className="font-semibold text-white">IBILOLA-INTER</p>
                    <p>Cotonou, Bénin</p>
                    <p>26 juin 2027 · 18h00 WAT</p>
                    <a
                      href={WHATSAPP_BASE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block pt-0.5 font-medium text-white underline decoration-[#3195E0]/70 underline-offset-4 transition-colors hover:text-[#F3B428] hover:decoration-[#F3B428]"
                    >
                      +229 65 60 96 17
                    </a>
                  </address>

                  <ul className="flex flex-col items-center gap-2 font-body text-[13.5px] text-[#DCE9F7] sm:items-start">
                    <li>
                      <a
                        href={WHATSAPP_BASE}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F3B428]"
                      >
                        <span>WhatsApp</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#3195E0]" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={handleCandidater}
                        className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[#F3B428]"
                      >
                        <span>Candidater</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#3195E0]" aria-hidden="true" />
                      </button>
                    </li>
                    <li>
                      <a
                        href="#ceremonie"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F3B428]"
                      >
                        <span>Calendrier</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#3195E0]" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href="#partenaires"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F3B428]"
                      >
                        <span>Partenaires</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#3195E0]" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Edition Meta Indicator (matching reference bottom-left score line) */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3B428] px-3 py-1 font-display text-[11px] font-extrabold text-[#0B2E59]">
                  <GoldStar className="h-3 w-3 text-[#0B2E59]" />
                  <span>1re édition</span>
                </span>
                <span className="font-body text-[12px] text-[#B7CFE6]">
                  {PARTICIPATING_COUNTRY_NAMES.join(' · ')}
                </span>
              </div>
            </div>

            {/* CENTER: Brand Title, Playfair Motto & Dual Pill CTAs */}
            <div className="order-1 flex flex-col items-center text-center lg:order-2 lg:px-4">
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.04] tracking-[-0.025em] text-white">
                Ibiola-Inter
                <span className="block text-[#F3B428]">Awards 2027</span>
              </h2>
              <p className="mt-3 max-w-[380px] font-serif-editorial text-[17px] italic leading-[1.45] text-[#D7E8F9] sm:text-[18.5px]">
                Célébrer les talents, honorer les impacts
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={handleCandidater}
                  className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#F3B428] py-2.5 pl-6 pr-2.5 font-body text-[13.5px] font-semibold text-[#0B2E59] shadow-[0_14px_28px_-14px_rgba(243,180,40,0.6)] transition-all hover:bg-[#f7c54e]"
                >
                  <span>Candidater</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0B2E59] text-[#F3B428] transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onPartnerClick}
                  className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#3195E0]/75 bg-[#0E3668]/80 py-2.5 pl-6 pr-2.5 font-body text-[13.5px] font-semibold text-white transition-all hover:border-[#3195E0] hover:bg-[#3195E0]"
                >
                  <span>Devenir partenaire</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#3195E0] text-white transition-transform group-hover:translate-x-0.5 group-hover:bg-[#0B2E59]">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>

            {/* RIGHT: Quick Links (2 columns) + Light Legal Pill */}
            <div className="order-3 flex flex-col items-center justify-between gap-7 text-center sm:items-end sm:text-left lg:order-3">
              <div className="w-full max-w-[340px] sm:ml-auto">
                <h3 className="font-display text-[17px] font-bold text-[#F3B428]">
                  Accès rapide
                </h3>
                <ul className="mt-3.5 grid grid-cols-2 gap-x-6 gap-y-2.5 font-body text-[13.5px] text-[#DCE9F7]">
                  {QUICK_LINKS.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="transition-colors hover:text-[#F3B428]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Light crisp legal strip matching reference bottom-right cream pill */}
              <div className="inline-flex max-w-full items-center justify-center gap-x-3 rounded-lg bg-[#F2F7FC] px-3.5 py-2 font-body text-[11px] font-medium text-[#0B2E59] shadow-sm sm:ml-auto sm:gap-x-3.5 sm:px-4 sm:text-[11.5px]">
                <a href="#iia" className="whitespace-nowrap transition-colors hover:text-[#3195E0]">
                  Règlement
                </a>
                <span className="h-3 w-px shrink-0 bg-[#0B2E59]/20" aria-hidden="true" />
                <a href="#categories" className="whitespace-nowrap transition-colors hover:text-[#3195E0]">
                  Confidentialité &amp; APDP
                </a>
                <span className="h-3 w-px shrink-0 bg-[#0B2E59]/20" aria-hidden="true" />
                <span className="whitespace-nowrap font-semibold">© 2027 IIA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
