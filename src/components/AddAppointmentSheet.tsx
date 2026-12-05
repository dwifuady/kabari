import { useEffect, useState, type FormEvent } from 'react';
import { BellRing, ChevronDown, X } from 'lucide-react';
import type { Appointment, DayOffset, Doctor, ReminderSettings } from '../types';
import { getAvailableSlotsForDoctor, type AddAppointmentInput } from '../store/clinicLogic';
import { formatIndonesianDate, getDayTabLabel } from '../utils/date';

interface AddAppointmentSheetProps {
  open: boolean;
  doctors: Doctor[];
  appointments: Appointment[];
  defaultDay: DayOffset;
  defaultDoctorId?: string;
  reminders: ReminderSettings;
  providerLabel: string;
  clientLabel: string;
  onClose: () => void;
  onSubmit: (input: AddAppointmentInput) => void;
}

const DAY_OFFSETS: DayOffset[] = [0, 1, 2];

export function AddAppointmentSheet({
  open,
  doctors,
  appointments,
  defaultDay,
  defaultDoctorId,
  reminders,
  providerLabel,
  clientLabel,
  onClose,
  onSubmit,
}: AddAppointmentSheetProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [dayOffset, setDayOffset] = useState<DayOffset>(defaultDay);
  const [doctorId, setDoctorId] = useState(defaultDoctorId || doctors[0]?.id || '');
  const [selectedTime, setSelectedTime] = useState('');
  const [showNote, setShowNote] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!open) return;
    setPatientName('');
    setPhone('');
    setNote('');
    setShowNote(false);
    setDayOffset(defaultDay);
    const chosenDoctorId = defaultDoctorId || doctors[0]?.id || '';
    setDoctorId(chosenDoctorId);
  }, [open, defaultDay, defaultDoctorId, doctors]);

  const activeDoctor = doctors.find((d) => d.id === doctorId) ?? doctors[0];
  const availableSlots = activeDoctor
    ? getAvailableSlotsForDoctor(activeDoctor, appointments, dayOffset)
    : [];

  useEffect(() => {
    if (!open || !activeDoctor) return;
    if (availableSlots.length > 0) {
      setSelectedTime((prev) => (availableSlots.includes(prev) ? prev : availableSlots[0]));
    } else {
      setSelectedTime(activeDoctor.slots[0] ?? '09:00');
    }
  }, [open, doctorId, dayOffset, activeDoctor, availableSlots.join(',')]);

  if (!open || !activeDoctor) return null;

  const canSubmit = patientName.trim().length > 0 && phone.replace(/\D/g, '').length >= 8 && selectedTime;
  const providerLower = providerLabel.toLowerCase();
  const clientLower = clientLabel.toLowerCase();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    onSubmit({
      doctorId: activeDoctor.id,
      dayOffset,
      time: selectedTime,
      patientName,
      phone,
      note: showNote ? note : undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-apt-title"
        className="animate-slide-up flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-h-[88dvh] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-black/15" />
        </div>

        <div className="flex shrink-0 items-center justify-between border-b border-black/[0.06] px-5 py-3.5 sm:py-4">
          <div>
            <h2 id="add-apt-title" className="text-lg font-semibold text-[#1D1D1F]">
              Janji Baru
            </h2>
            <p className="text-xs text-[#6E6E73]">
              Isi 3 data utama — pengingat WA langsung terjadwal otomatis.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2F2F7] text-[#6E6E73] transition hover:bg-[#E5E5EA] hover:text-[#1D1D1F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="patient-name"
                  className="mb-1.5 block text-xs font-medium text-[#6E6E73]"
                >
                  Nama {clientLower}
                </label>
                <input
                  id="patient-name"
                  type="text"
                  required
                  placeholder="Contoh: Ibu Dewi"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full rounded-xl border border-black/[0.1] bg-[#FAFAFC] px-3.5 py-2.5 text-base text-[#1D1D1F] outline-none transition focus:border-[#0A7EA4] focus:bg-white focus:ring-2 focus:ring-[#0A7EA4]/15 sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="patient-phone"
                  className="mb-1.5 block text-xs font-medium text-[#6E6E73]"
                >
                  Nomor WhatsApp
                </label>
                <input
                  id="patient-phone"
                  type="tel"
                  inputMode="tel"
                  required
                  placeholder="0812-xxxx-xxxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-black/[0.1] bg-[#FAFAFC] px-3.5 py-2.5 text-base tabular-nums text-[#1D1D1F] outline-none transition focus:border-[#0A7EA4] focus:bg-white focus:ring-2 focus:ring-[#0A7EA4]/15 sm:text-sm"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#6E6E73]">
                  Pilih hari &amp; {providerLower}
                </span>
                <span className="text-xs text-[#6E6E73]">{formatIndonesianDate(dayOffset)}</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#F2F2F7] p-1">
                {DAY_OFFSETS.map((offset) => (
                  <button
                    key={offset}
                    type="button"
                    onClick={() => setDayOffset(offset)}
                    className={`min-h-[38px] rounded-lg py-1.5 text-xs font-medium transition sm:min-h-0 ${
                      dayOffset === offset
                        ? 'bg-white text-[#1D1D1F] shadow-xs'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {getDayTabLabel(offset)}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {doctors.map((doctor) => {
                  const selected = doctor.id === activeDoctor.id;
                  return (
                    <button
                      key={doctor.id}
                      type="button"
                      onClick={() => setDoctorId(doctor.id)}
                      className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-left text-xs transition sm:min-h-0 ${
                        selected
                          ? 'border-[#0A7EA4] bg-[#0A7EA4]/8 font-semibold text-[#0A7EA4]'
                          : 'border-black/[0.08] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]'
                      }`}
                    >
                      <div>{doctor.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-[#6E6E73]">Jam sesi</span>
                <span className="text-[11px] text-[#6E6E73]">
                  {availableSlots.length} slot kosong
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {activeDoctor.slots.map((slot) => {
                  const isFree = availableSlots.includes(slot);
                  const isSelected = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`min-h-[44px] rounded-xl border py-2 text-xs font-medium tabular-nums transition sm:min-h-0 ${
                        isSelected
                          ? 'border-[#0A7EA4] bg-[#0A7EA4] text-white shadow-xs'
                          : isFree
                            ? 'border-black/[0.08] bg-white text-[#1D1D1F] hover:border-[#0A7EA4]/40 hover:bg-[#F5F5F7]'
                            : 'border-dashed border-black/[0.08] bg-[#F5F5F7] text-[#8E8E93]'
                      }`}
                    >
                      {slot}
                      {!isFree && <span className="block text-[10px] font-normal">terisi</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              {!showNote ? (
                <button
                  type="button"
                  onClick={() => setShowNote(true)}
                  className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-[#0A7EA4] hover:underline"
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                  <span>Tambah catatan singkat (opsional)</span>
                </button>
              ) : (
                <div>
                  <label
                    htmlFor="patient-note"
                    className="mb-1.5 block text-xs font-medium text-[#6E6E73]"
                  >
                    Catatan sesi / kebutuhan (opsional)
                  </label>
                  <input
                    id="patient-note"
                    type="text"
                    placeholder="Contoh: Sesi rutin, konsultasi lanjutan"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full rounded-xl border border-black/[0.1] bg-[#FAFAFC] px-3.5 py-2.5 text-base text-[#1D1D1F] outline-none transition focus:border-[#0A7EA4] focus:bg-white sm:text-sm"
                  />
                </div>
              )}
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl bg-[#F0FDF4] px-3.5 py-2.5 text-xs text-[#166534]">
              <BellRing className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
              <span>
                {reminders.hMinusOneEnabled || reminders.hMinusTwoHoursEnabled
                  ? `Pengingat WA otomatis aktif (H-1 pukul ${reminders.hMinusOneTime}${
                      reminders.hMinusTwoHoursEnabled ? ' & H-2 jam' : ''
                    }).`
                  : 'Pengingat WA otomatis sedang nonaktif. Anda tetap bisa kirim manual.'}
              </span>
            </div>
          </div>

          <div className="safe-sheet-bottom flex shrink-0 items-center justify-end gap-2 border-t border-black/[0.06] bg-white px-5 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl px-4 py-2.5 text-sm font-medium text-[#6E6E73] transition hover:bg-[#F2F2F7] hover:text-[#1D1D1F]"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="min-h-[44px] flex-1 rounded-xl bg-[#0A7EA4] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#08698A] disabled:cursor-not-allowed disabled:opacity-45 sm:flex-initial"
            >
              Simpan Janji
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
