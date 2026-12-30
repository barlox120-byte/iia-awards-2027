import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Handshake,
  Info,
  X,
} from 'lucide-react';
import {
  PARTICIPATING_COUNTRY_NAMES,
  PARTNER_SLOTS,
  WHATSAPP_BASE,
} from '../data/content';
import { GoldStar } from './AfricanMotifs';

export type InquiryTab = 'candidature' | 'partenariat' | 'vote';

interface InquiryModalProps {
  open: boolean;
  initialTab: InquiryTab;
  contextLabel?: string;
  onClose: () => void;
}

const TAB_CONFIG: Record<
  InquiryTab,
  {
    label: string;
    title: string;
    subtitle: string;
    icon: React.ComponentType<{ className?: string }>;
    bullets: string[];
  }
> = {
  candidature: {
    label: 'Candidature',
    title: 'Préparer un dossier de candidature',
    subtitle:
      'Dépôt entièrement gratuit en ligne jusqu’au 31 mars 2027 pour les 5 pays participants.',
    icon: FileText,
    bullets: [
      '13 catégories compétitives ouvertes (contrôle 18–35 ans pour Jeune Talent).',
      'Évaluation sur 100 points par un jury indépendant (70 % de la note finale).',
      'Sauvegarde brouillon sécurisée et justificatifs protégés (conformité APDP).',
    ],
  },
  partenariat: {
    label: 'Partenariat',
    title: 'Demander le dossier partenaire officiel',
    subtitle:
      'Associez votre institution ou marque à une cérémonie panafricaine visant 1M de portée cumulée.',
    icon: Handshake,
    bullets: [
      '4 niveaux dédiés : Sponsor Officiel (Or), Institutionnel, Média et Technique.',
      'Visibilité régionale sur Bénin, Sénégal, Côte d’Ivoire, Cameroun et Burkina Faso.',
      'Présence protocolaire lors de la soirée de gala le 26 juin 2027 à Cotonou.',
    ],
  },
  vote: {
    label: 'Infos & Vote',
    title: 'Informations officielles & vote public',
    subtitle:
      'Le vote public ouvre début mai 2027 et se clôture automatiquement le 31 mai 2027.',
    icon: Info,
    bullets: [
      'Tarif transparent : 100 FCFA par vote avec reçu immédiat.',
      'Paiement mobile money & carte bancaire (XOF et Cameroun XAF).',
      'Formule officielle : Jury indépendant 70 % + Vote du public 30 %.',
    ],
  },
};

export const InquiryModal: React.FC<InquiryModalProps> = ({
  open,
  initialTab,
  contextLabel,
  onClose,
}) => {
  const [tab, setTab] = useState<InquiryTab>(initialTab);
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState(PARTICIPATING_COUNTRY_NAMES[0]);
  const [contact, setContact] = useState('');
  const [detail, setDetail] = useState(contextLabel ?? '');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setDetail(contextLabel ?? '');
      setError('');
      setSubmitted(false);
    }
  }, [open, initialTab, contextLabel]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const current = TAB_CONFIG[tab];
  const Icon = current.icon;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Veuillez indiquer votre nom complet ou votre organisation.');
      return;
    }
    if (contact.trim().length < 5) {
      setError('Veuillez renseigner un numéro WhatsApp ou une adresse e-mail valide.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    [
      `Bonjour IBIOLA-INTER AWARDS (${current.label})`,
      `Nom / Organisation : ${fullName.trim()}`,
      `Pays : ${country}`,
      `Contact : ${contact.trim()}`,
      detail.trim() ? `Objet : ${detail.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  );

  const whatsappHref = `${WHATSAPP_BASE}?text=${whatsappMessage}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="iia-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Fermer la fenêtre"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[#061830]/65 backdrop-blur-sm"
      />

      {/* Modal Panel */}
      <div className="relative z-10 max-h-[92vh] w-full max-w-[640px] overflow-y-auto rounded-[28px] border border-[#0B2E59]/12 bg-white shadow-[0_32px_80px_-20px_rgba(6,24,48,0.55)]">
        {/* Prestige Top Accent Header */}
        <div className="iia-gradient-sky-deep relative px-6 pb-6 pt-6 text-white sm:px-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/15 text-white transition-colors hover:bg-white/25"
          >
            <X className="h-4.5 w-4.5" />
          </button>

          <p className="inline-flex items-center gap-1.5 font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FDE68A]">
            <GoldStar className="h-3 w-3 text-[#F3B428]" />
            <span>Secrétariat officiel · IIA 2027</span>
          </p>

          <h2
            id="iia-modal-title"
            className="mt-2 pr-10 font-display text-[clamp(1.3rem,2.6vw,1.65rem)] font-extrabold leading-[1.18]"
          >
            {current.title}
          </h2>
          <p className="mt-1.5 max-w-[500px] font-body text-[13px] leading-[1.55] text-[#DCEBFA]">
            {current.subtitle}
          </p>

          {/* 3-Tab Switcher */}
          <div
            role="tablist"
            aria-label="Type de demande"
            className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-[#061830]/28 p-1"
          >
            {(['candidature', 'partenariat', 'vote'] as InquiryTab[]).map((key) => {
              const isSelected = tab === key;
              return (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setTab(key);
                    setSubmitted(false);
                    setError('');
                  }}
                  className={`cursor-pointer rounded-lg px-2 py-2 font-body text-[12px] font-semibold transition-colors sm:text-[12.5px] ${
                    isSelected
                      ? 'bg-white text-[#0B2E59] shadow-sm'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {TAB_CONFIG[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6 sm:px-8 sm:py-7">
          {/* Official Highlights Strip */}
          <div className="rounded-2xl border border-[#3195E0]/18 bg-[#F4F8FC] p-4">
            <div className="flex items-center gap-2 font-display text-[12.5px] font-bold text-[#0B2E59]">
              <Icon className="h-4 w-4 text-[#3195E0]" aria-hidden="true" />
              <span>Points clés officiels</span>
            </div>
            <ul className="mt-2.5 space-y-1.5 font-body text-[12.5px] leading-[1.5] text-[#3F5670]">
              {current.bullets.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F3B428]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {submitted ? (
            <div
              role="status"
              className="mt-6 rounded-2xl border border-[#3195E0]/30 bg-[#EEF6FD] p-5 text-center"
            >
              <CheckCircle2
                className="mx-auto h-9 w-9 text-[#C97D03]"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-display text-[16px] font-bold text-[#0B2E59]">
                Votre demande est prête
              </h3>
              <p className="mt-1.5 font-body text-[13px] leading-[1.55] text-[#3F5670]">
                Transmettez directement ce récapitulatif au secrétariat officiel
                IBILOLA-INTER via WhatsApp (<strong className="text-[#0B2E59]">+229 65 60 96 17</strong>).
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B2E59] px-6 py-2.5 font-body text-[13px] font-semibold text-white transition-colors hover:bg-[#124682]"
                >
                  <span>Envoyer via WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#F3B428]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="cursor-pointer rounded-full border border-[#0B2E59]/20 bg-white px-5 py-2.5 font-body text-[13px] font-medium text-[#0B2E59] transition-colors hover:border-[#3195E0]"
                >
                  Modifier
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="iia-inq-name"
                    className="mb-1.5 block font-body text-[12px] font-semibold text-[#0B2E59]"
                  >
                    Nom complet / Organisation
                  </label>
                  <input
                    id="iia-inq-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Ex. Direction générale"
                    className="w-full rounded-xl border border-[#0B2E59]/18 bg-white px-3.5 py-2.5 font-body text-[13px] text-[#0B2E59] placeholder:text-[#7E94AB] focus:border-[#3195E0] focus:outline-none focus:ring-2 focus:ring-[#3195E0]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="iia-inq-country"
                    className="mb-1.5 block font-body text-[12px] font-semibold text-[#0B2E59]"
                  >
                    Pays
                  </label>
                  <select
                    id="iia-inq-country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-xl border border-[#0B2E59]/18 bg-white px-3.5 py-2.5 font-body text-[13px] text-[#0B2E59] focus:border-[#3195E0] focus:outline-none focus:ring-2 focus:ring-[#3195E0]/25"
                  >
                    {PARTICIPATING_COUNTRY_NAMES.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="iia-inq-contact"
                    className="mb-1.5 block font-body text-[12px] font-semibold text-[#0B2E59]"
                  >
                    WhatsApp ou e-mail
                  </label>
                  <input
                    id="iia-inq-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="+229 ... ou contact@..."
                    className="w-full rounded-xl border border-[#0B2E59]/18 bg-white px-3.5 py-2.5 font-body text-[13px] text-[#0B2E59] placeholder:text-[#7E94AB] focus:border-[#3195E0] focus:outline-none focus:ring-2 focus:ring-[#3195E0]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="iia-inq-detail"
                    className="mb-1.5 block font-body text-[12px] font-semibold text-[#0B2E59]"
                  >
                    {tab === 'partenariat' ? 'Niveau souhaité' : 'Objet / Catégorie'}
                  </label>
                  {tab === 'partenariat' ? (
                    <select
                      id="iia-inq-detail"
                      value={detail}
                      onChange={(e) => setDetail(e.target.value)}
                      className="w-full rounded-xl border border-[#0B2E59]/18 bg-white px-3.5 py-2.5 font-body text-[13px] text-[#0B2E59] focus:border-[#3195E0] focus:outline-none focus:ring-2 focus:ring-[#3195E0]/25"
                    >
                      <option value="">Sélectionner un niveau</option>
                      {PARTNER_SLOTS.map((slot) => (
                        <option key={slot.id} value={slot.tier}>
                          {slot.tier}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id="iia-inq-detail"
                      type="text"
                      value={detail}
                      onChange={(e) => setDetail(e.target.value)}
                      placeholder="Ex. Leadership, Jeune Talent..."
                      className="w-full rounded-xl border border-[#0B2E59]/18 bg-white px-3.5 py-2.5 font-body text-[13px] text-[#0B2E59] placeholder:text-[#7E94AB] focus:border-[#3195E0] focus:outline-none focus:ring-2 focus:ring-[#3195E0]/25"
                    />
                  )}
                </div>
              </div>

              {error && (
                <p role="alert" className="font-body text-[12px] font-medium text-[#B45309]">
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                <a
                  href={WHATSAPP_BASE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center font-body text-[12.5px] font-medium text-[#526982] underline decoration-[#3195E0]/60 underline-offset-4 transition-colors hover:text-[#0B2E59]"
                >
                  Contacter directement sur WhatsApp
                </a>

                <button
                  type="submit"
                  className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F3B428] px-6 py-2.5 font-body text-[13.5px] font-semibold text-[#0B2E59] shadow-[0_10px_24px_-12px_rgba(201,125,3,0.65)] transition-colors hover:bg-[#f7c54e]"
                >
                  <span>Valider la demande</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
