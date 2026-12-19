import type { AppView } from '../types/app';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenBooking: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'offerings', label: 'Offerings' },
  { id: 'ask', label: 'Ask AI' },
  { id: 'lab', label: 'AI Lab' },
  { id: 'compass', label: 'Compass' },
  { id: 'kit', label: 'Speaker Kit' },
  { id: 'author', label: 'Author' },
];

export function Header({ activeView, onNavigate, onOpenBooking }: HeaderProps) {
  return (
    <header className="shrink-0 border-b border-[#DFE3EA]/90 bg-[#F6F7F9]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-5 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-[17px] font-extrabold tracking-[-0.03em] text-[#17191E] transition hover:text-[#6B5B8C]"
        >
          Parul Gupta
        </button>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition ${
                  isActive
                    ? 'bg-white text-[#17191E] shadow-[0_1px_2px_rgba(23,25,30,0.08)]'
                    : 'text-[#555C6B] hover:text-[#17191E]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex h-9 items-center justify-center rounded-lg bg-[#17191E] px-4 text-[12.5px] font-semibold text-white transition hover:bg-[#6B5B8C]"
        >
          Book
        </button>
      </div>

      {/* Tablet & mobile horizontal navigation */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center gap-1 overflow-x-auto border-t border-[#EBEEF3] px-4 py-1.5 lg:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1 text-[12px] font-semibold transition ${
                isActive ? 'bg-[#17191E] text-white' : 'text-[#555C6B]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
