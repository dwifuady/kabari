import { CalendarCheck2, Plus, Settings } from 'lucide-react';

export type AppTab = 'schedule' | 'settings';

interface TopBarProps {
  clinicName: string;
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
  onAddAppointment: () => void;
}

export function TopBar({
  clinicName,
  activeTab,
  onChangeTab,
  onAddAppointment,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-black/[0.06] bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onChangeTab('schedule')}
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0A7EA4] text-white shadow-xs">
              <CalendarCheck2 className="h-5 w-5" strokeWidth={2.2} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-semibold tracking-tight text-[#1D1D1F]">
                  Temu
                </span>
                <span className="hidden rounded-full bg-[#0A7EA4]/10 px-2 py-0.5 text-[11px] font-medium text-[#0A7EA4] sm:inline-block">
                  Demo Klinik
                </span>
              </div>
              <p className="truncate text-xs text-[#6E6E73]">{clinicName}</p>
            </div>
          </button>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            aria-label="Navigasi utama"
            className="flex items-center rounded-xl bg-[#F2F2F7] p-1"
          >
            <button
              type="button"
              onClick={() => onChangeTab('schedule')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all sm:text-[13px] ${
                activeTab === 'schedule'
                  ? 'bg-white text-[#1D1D1F] shadow-xs'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Jadwal
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('settings')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all sm:text-[13px] ${
                activeTab === 'settings'
                  ? 'bg-white text-[#1D1D1F] shadow-xs'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              <Settings className="h-3.5 w-3.5" />
              <span>Pengaturan</span>
            </button>
          </nav>

          {activeTab === 'schedule' && (
            <button
              type="button"
              onClick={onAddAppointment}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A7EA4] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#08698A] active:scale-[0.98] sm:px-4 sm:text-[13px]"
            >
              <Plus className="h-4 w-4" strokeWidth={2.4} />
              <span className="hidden sm:inline">Janji Baru</span>
              <span className="sm:hidden">Janji</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
