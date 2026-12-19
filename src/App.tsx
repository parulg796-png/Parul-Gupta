import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { OfferingsView } from './components/OfferingsView';
import { SpeakToHerView } from './components/SpeakToHerView';
import { AiLabView } from './components/AiLabView';
import { CompassView } from './components/CompassView';
import { SpeakerKitView } from './components/SpeakerKitView';
import { MeetAuthorView } from './components/MeetAuthorView';
import { BookingDrawer } from './components/BookingDrawer';
import { PhotoLightbox } from './components/PhotoLightbox';
import { CONTACT_EMAIL, type OfferCategory } from './data/portfolioData';
import type { AppView, AskMessage, LabMode } from './types/app';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [offerCategory, setOfferCategory] = useState<OfferCategory>('all');
  const [labMode, setLabMode] = useState<LabMode>('diagnose');
  const [selectedPillar, setSelectedPillar] = useState('Fairness');
  const [messages, setMessages] = useState<AskMessage[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState('');
  const [expandedPhoto, setExpandedPhoto] = useState<{
    src: string;
    title: string;
    note: string;
  } | null>(null);

  const handleOpenBooking = useCallback((topic = '') => {
    setBookingTopic(topic);
    setBookingOpen(true);
  }, []);

  const handleExploreCategory = useCallback((category: OfferCategory) => {
    setOfferCategory(category);
    setActiveView('offerings');
  }, []);

  const handleInspectPillar = useCallback((pillarTitle: string) => {
    setSelectedPillar(pillarTitle);
    setActiveView('compass');
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F7F9] text-[#17191E] lg:h-screen lg:overflow-hidden">
      <Header
        activeView={activeView}
        onNavigate={setActiveView}
        onOpenBooking={() => handleOpenBooking()}
      />

      <main className="flex-1 min-h-0">
        {activeView === 'home' && (
          <HomeView
            onNavigate={setActiveView}
            onExploreCategory={handleExploreCategory}
          />
        )}

        {activeView === 'offerings' && (
          <OfferingsView
            category={offerCategory}
            onCategoryChange={setOfferCategory}
            onBookOffer={(offerTitle) => handleOpenBooking(offerTitle)}
          />
        )}

        {activeView === 'ask' && (
          <SpeakToHerView
            messages={messages}
            setMessages={setMessages}
            onNavigate={setActiveView}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {activeView === 'lab' && (
          <AiLabView
            mode={labMode}
            setMode={setLabMode}
            onInspectPillar={handleInspectPillar}
            onSendKeynotePitch={(summary) => handleOpenBooking(summary)}
          />
        )}

        {activeView === 'compass' && (
          <CompassView
            selectedPillarTitle={selectedPillar}
            onSelectPillar={setSelectedPillar}
            onTryInLab={() => {
              setLabMode('diagnose');
              setActiveView('lab');
            }}
            onExpandPhoto={setExpandedPhoto}
          />
        )}

        {activeView === 'kit' && (
          <SpeakerKitView
            onInquireTopic={(topic) => handleOpenBooking(topic)}
            onExpandPhoto={setExpandedPhoto}
          />
        )}

        {activeView === 'author' && (
          <MeetAuthorView
            onOpenBooking={() => handleOpenBooking()}
            onNavigateToSpeak={() => setActiveView('ask')}
          />
        )}
      </main>

      <footer className="shrink-0 border-t border-[#DFE3EA]/80 bg-[#F6F7F9]">
        <div className="mx-auto flex h-10 max-w-[1280px] items-center justify-between gap-4 px-5 text-[11.5px] text-[#555C6B] lg:px-8">
          <span className="truncate">
            Parul Gupta · IIT Delhi · IIEX Bangkok · IIL USA
          </span>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="shrink-0 font-medium transition hover:text-[#17191E]"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </footer>

      <BookingDrawer
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialTopic={bookingTopic}
      />

      <PhotoLightbox
        photo={expandedPhoto}
        onClose={() => setExpandedPhoto(null)}
      />
    </div>
  );
}
