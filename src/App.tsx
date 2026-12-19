import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { OfferingsView } from './components/OfferingsView';
import { SpeakToHerView } from './components/SpeakToHerView';
import { MeetAuthorView } from './components/MeetAuthorView';
import { BookingDrawer } from './components/BookingDrawer';
import { CONTACT_EMAIL, type OfferCategory } from './data/portfolioData';
import type { AppView, AskMessage } from './types/app';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [offerCategory, setOfferCategory] = useState<OfferCategory>('all');
  const [messages, setMessages] = useState<AskMessage[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState('');

  const handleOpenBooking = useCallback((topic = '') => {
    setBookingTopic(topic);
    setBookingOpen(true);
  }, []);

  const handleExploreCategory = useCallback((category: OfferCategory) => {
    setOfferCategory(category);
    setActiveView('offerings');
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

        {activeView === 'speak' && (
          <SpeakToHerView
            messages={messages}
            setMessages={setMessages}
            onNavigate={setActiveView}
            onOpenBooking={() => handleOpenBooking()}
          />
        )}

        {activeView === 'author' && (
          <MeetAuthorView
            onOpenBooking={() => handleOpenBooking()}
            onNavigateToSpeak={() => setActiveView('speak')}
          />
        )}
      </main>

      <footer className="shrink-0 border-t border-[#DFE3EA]/80 bg-[#F6F7F9]">
        <div className="mx-auto flex h-10 max-w-[1200px] items-center justify-between gap-4 px-5 text-[11.5px] text-[#555C6B] lg:px-8">
          <span className="truncate">
            Parul · AI Coaching, Workshops &amp; Speaking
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
    </div>
  );
}
