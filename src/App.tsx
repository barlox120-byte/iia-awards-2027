import { useEffect, useState } from 'react';
import { HeaderAndHero } from './components/HeaderAndHero';
import { VisionSection } from './components/VisionSection';
import { ScheduleSection } from './components/ScheduleSection';
import { ExcellenceSection } from './components/ExcellenceSection';
import { ParticipationSection } from './components/ParticipationSection';
import { PartnersAndQuote } from './components/PartnersAndQuote';
import { SiteFooter } from './components/SiteFooter';
import { InquiryModal, InquiryTab } from './components/InquiryModal';

const SECTION_IDS = ['top', 'iia', 'ceremonie', 'categories', 'partenaires'];

export default function App() {
  const [activeSection, setActiveSection] = useState('top');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<InquiryTab>('candidature');
  const [modalContext, setModalContext] = useState<string | undefined>(undefined);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        { rootMargin: '-35% 0px -50% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const openModal = (tab: InquiryTab, contextLabel?: string) => {
    setModalTab(tab);
    setModalContext(contextLabel);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#0F1F33]">
      <HeaderAndHero
        activeSection={activeSection}
        onContactClick={() => openModal('candidature')}
      />
      <main>
        <VisionSection />
        <ScheduleSection
          onSelectStep={(stepTitle) => openModal('vote', stepTitle)}
        />
        <ExcellenceSection
          onActionClick={() => openModal('candidature')}
        />
        <ParticipationSection
          onCandidaterClick={() => openModal('candidature')}
          onVoterClick={() => openModal('vote', 'Vote public · 100 FCFA')}
        />
        <PartnersAndQuote
          onPartnerClick={() => openModal('partenariat')}
        />
      </main>
      <SiteFooter
        onPartnerClick={() => openModal('partenariat')}
        onCandidaterClick={() => openModal('candidature')}
      />

      <InquiryModal
        open={modalOpen}
        initialTab={modalTab}
        contextLabel={modalContext}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
