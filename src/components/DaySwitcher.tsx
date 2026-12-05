import { BellRing } from 'lucide-react';
import type { DayOffset, ReminderSettings } from '../types';
import type { DaySummary } from '../store/clinicLogic';
import { formatIndonesianDate, getDayTabLabel } from '../utils/date';

export type ScheduleFilter = 'all' | 'attention';

interface DaySwitcherProps {
  selectedDay: DayOffset;
  onSelectDay: (day: DayOffset) => void;
  summary: DaySummary;
  filter: ScheduleFilter;
  onChangeFilter: (filter: ScheduleFilter) => void;
  reminders: ReminderSettings;
  clientLabel: string;
  onOpenSettings: () => void;
}

const DAY_OFFSETS: DayOffset[] = [0, 1, 2];

export function DaySwitcher({
  selectedDay,
  onSelectDay,
  summary,
  filter,
  onChangeFilter,
  reminders,
  clientLabel,
  onOpenSettings,
}: DaySwitcherProps) {
  const pendingCount = summary.waiting + summary.attention;
  const clientLower = clientLabel.toLowerCase();

  let reminderLine = 'Pengingat WA otomatis nonaktif';
  if (reminders.hMinusOneEnabled && reminders.hMinusTwoHoursEnabled) {
    reminderLine = `Pengingat WA aktif · H-1 (${reminders.hMinusOneTime}) & H-2 jam`;
  } else if (reminders.hMinusOneEnabled) {
    reminderLine = `Pengingat WA aktif · H-1 pukul ${reminders.hMinusOneTime}`;
  } else if (reminders.hMinusTwoHoursEnabled) {
    reminderLine = 'Pengingat WA aktif · H-2 jam sebelum jadwal';
  }

  return (
    <section className="space-y-3.5 sm:space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-[#1D1D1F] sm:text-[28px]">
            {getDayTabLabel(selectedDay)}
            <span className="ml-2 text-sm font-normal text-[#6E6E73] sm:ml-2.5 sm:text-lg">
              {formatIndonesianDate(selectedDay)}
            </span>
          </h1>
          <p className="mt-1 text-[13px] text-[#6E6E73] sm:text-sm">
            {summary.total === 0 ? (
              `Belum ada jadwal ${clientLower}.`
            ) : (
              <>
                <span className="font-medium text-[#1D1D1F]">
                  {summary.total} {clientLower}
                </span>
                {' · '}
                <span className="text-[#15803D]">
                  {summary.confirmed + summary.completed} terkonfirmasi
                </span>
                {pendingCount > 0 && (
                  <>
                    {' · '}
                    <span className="text-[#B45309]">{pendingCount} perlu dipantau</span>
                  </>
                )}
              </>
            )}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pilih hari"
          className="grid w-full grid-cols-3 rounded-2xl bg-[#E9E9EE] p-1 sm:inline-flex sm:w-auto sm:rounded-xl"
        >
          {DAY_OFFSETS.map((offset) => {
            const active = selectedDay === offset;
            return (
              <button
                key={offset}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectDay(offset)}
                className={`min-h-[40px] rounded-xl px-3 py-1.5 text-[13px] font-medium transition-all sm:min-h-0 sm:rounded-lg sm:px-4 ${
                  active
                    ? 'bg-white text-[#1D1D1F] shadow-xs'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {getDayTabLabel(offset)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 rounded-2xl border border-black/[0.05] bg-white px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-2.5">
        <button
          type="button"
          onClick={onOpenSettings}
          className="group flex items-center gap-2.5 text-left text-xs text-[#6E6E73] transition hover:text-[#1D1D1F] sm:text-[13px]"
        >
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full sm:h-6 sm:w-6 ${
              reminders.hMinusOneEnabled || reminders.hMinusTwoHoursEnabled
                ? 'bg-[#DCFCE7] text-[#15803D]'
                : 'bg-[#F2F2F7] text-[#6E6E73]'
            }`}
          >
            <BellRing className="h-3.5 w-3.5" />
          </span>
          <span className="flex-1 leading-snug">{reminderLine}</span>
          <span className="shrink-0 font-medium text-[#0A7EA4] group-hover:underline">Ubah</span>
        </button>

        {pendingCount > 0 && (
          <div className="grid grid-cols-2 gap-1.5 sm:flex sm:items-center">
            <button
              type="button"
              onClick={() => onChangeFilter('all')}
              className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-medium transition sm:min-h-0 sm:rounded-full sm:py-1 ${
                filter === 'all'
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-[#F2F2F7] text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Semua ({summary.total})
            </button>
            <button
              type="button"
              onClick={() => onChangeFilter('attention')}
              className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-medium transition sm:min-h-0 sm:rounded-full sm:py-1 ${
                filter === 'attention'
                  ? 'bg-[#FEF3C7] text-[#92400E] ring-1 ring-[#F59E0B]/40'
                  : 'bg-[#F2F2F7] text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Perlu dipantau ({pendingCount})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
