import { CalendarDays, Plus, Settings } from 'lucide-react';
import type { AppTab } from './TopBar';

interface MobileBottomBarProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
  onAddAppointment: () => void;
}

export function MobileBottomBar({
  activeTab,
  onChangeTab,
  onAddAppointment,
}: MobileBottomBarProps) {
  return (
    <nav
      aria-label="Navigasi mobile"
      className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-black/[0.08] bg-white/92 px-4 pt-2 backdrop-blur-xl sm:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 items-center gap-2">
        <button
          type="button"
          onClick={() => onChangeTab('schedule')}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl transition ${
            activeTab === 'schedule' ? 'text-[#0A7EA4]' : 'text-[#6E6E73]'
          }`}
        >
          <CalendarDays className="h-5 w-5" strokeWidth={activeTab === 'schedule' ? 2.3 : 1.9} />
          <span className="text-[11px] font-medium">Jadwal</span>
        </button>

        <button
          type="button"
          onClick={onAddAppointment}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl bg-[#0A7EA4] px-3 text-[13px] font-semibold text-white shadow-sm transition active:scale-[0.97]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
          <span>Janji Baru</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeTab('settings')}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl transition ${
            activeTab === 'settings' ? 'text-[#0A7EA4]' : 'text-[#6E6E73]'
          }`}
        >
          <Settings className="h-5 w-5" strokeWidth={activeTab === 'settings' ? 2.3 : 1.9} />
          <span className="text-[11px] font-medium">Pengaturan</span>
        </button>
      </div>
    </nav>
  );
}
