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
  onOpenSettings,
}: DaySwitcherProps) {
  const pendingCount = summary.waiting + summary.attention;

  let reminderLine = 'Pengingat WA otomatis nonaktif';
  if (reminders.hMinusOneEnabled && reminders.hMinusTwoHoursEnabled) {
    reminderLine = `Pengingat WA otomatis aktif · H-1 pukul ${reminders.hMinusOneTime} & H-2 jam`;
  } else if (reminders.hMinusOneEnabled) {
    reminderLine = `Pengingat WA otomatis aktif · H-1 pukul ${reminders.hMinusOneTime}`;
  } else if (reminders.hMinusTwoHoursEnabled) {
    reminderLine = 'Pengingat WA otomatis aktif · H-2 jam sebelum jadwal';
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-[28px]">
            {getDayTabLabel(selectedDay)}
            <span className="ml-2.5 text-base font-normal text-[#6E6E73] sm:text-lg">
              {formatIndonesianDate(selectedDay)}
            </span>
          </h1>
          <p className="mt-1 text-sm text-[#6E6E73]">
            {summary.total === 0 ? (
              'Belum ada janji pasien.'
            ) : (
              <>
                <span className="font-medium text-[#1D1D1F]">{summary.total} pasien</span>
                {' · '}
                <span className="text-[#15803D]">{summary.confirmed + summary.completed} terkonfirmasi</span>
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
          className="inline-flex w-full rounded-xl bg-[#E9E9EE] p-1 sm:w-auto"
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
                className={`flex-1 rounded-lg px-4 py-1.5 text-[13px] font-medium transition-all sm:flex-initial ${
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

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/[0.05] bg-white px-4 py-2.5">
        <button
          type="button"
          onClick={onOpenSettings}
          className="group flex items-center gap-2 text-left text-xs text-[#6E6E73] transition hover:text-[#1D1D1F] sm:text-[13px]"
        >
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              reminders.hMinusOneEnabled || reminders.hMinusTwoHoursEnabled
                ? 'bg-[#DCFCE7] text-[#15803D]'
                : 'bg-[#F2F2F7] text-[#6E6E73]'
            }`}
          >
            <BellRing className="h-3.5 w-3.5" />
          </span>
          <span>{reminderLine}</span>
          <span className="text-[#0A7EA4] opacity-80 group-hover:underline">Ubah</span>
        </button>

        {pendingCount > 0 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onChangeFilter('all')}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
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
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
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
