import { useEffect, useState, type FormEvent } from 'react';
import { BellRing, ChevronDown, X } from 'lucide-react';
import type { Appointment, DayOffset, Doctor, ReminderSettings } from '../types';
import { getAvailableSlotsForDoctor } from '../store/clinicLogic';
import { formatIndonesianDate, getDayTabLabel } from '../utils/date';
import type { AddAppointmentInput } from '../store/clinicLogic';

interface AddAppointmentSheetProps {
  open: boolean;
  doctors: Doctor[];
  appointments: Appointment[];
  defaultDay: DayOffset;
  defaultDoctorId?: string;
  reminders: ReminderSettings;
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
        className="animate-slide-up w-full max-w-lg overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/[0.06] px-5 py-4">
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
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2F2F7] text-[#6E6E73] transition hover:bg-[#E5E5EA] hover:text-[#1D1D1F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[82vh] space-y-5 overflow-y-auto px-5 py-5">
          {/* 1. Nama Pasien & WA */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="patient-name"
                className="mb-1.5 block text-xs font-medium text-[#6E6E73]"
              >
                Nama pasien
              </label>
              <input
                id="patient-name"
                type="text"
                autoFocus
                required
                placeholder="Contoh: Ibu Dewi"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full rounded-xl border border-black/[0.1] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#1D1D1F] outline-none transition focus:border-[#0A7EA4] focus:bg-white focus:ring-2 focus:ring-[#0A7EA4]/15"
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
                required
                placeholder="0812-xxxx-xxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-black/[0.1] bg-[#FAFAFC] px-3.5 py-2.5 text-sm tabular-nums text-[#1D1D1F] outline-none transition focus:border-[#0A7EA4] focus:bg-white focus:ring-2 focus:ring-[#0A7EA4]/15"
              />
            </div>
          </div>

          {/* 2. Hari & Dokter */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#6E6E73]">Pilih hari &amp; dokter</span>
              <span className="text-xs text-[#6E6E73]">{formatIndonesianDate(dayOffset)}</span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#F2F2F7] p-1">
              {DAY_OFFSETS.map((offset) => (
                <button
                  key={offset}
                  type="button"
                  onClick={() => setDayOffset(offset)}
                  className={`rounded-lg py-1.5 text-xs font-medium transition ${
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
                    className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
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

          {/* 3. Jam kosong */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-[#6E6E73]">Jam praktik</span>
              <span className="text-[11px] text-[#6E6E73]">
                {availableSlots.length} slot kosong
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {activeDoctor.slots.map((slot) => {
                const isFree = availableSlots.includes(slot);
                const isSelected = selectedTime === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedTime(slot)}
                    className={`rounded-xl border py-2 text-xs font-medium tabular-nums transition ${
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

          {/* Progressive disclosure: catatan opsional */}
          <div>
            {!showNote ? (
              <button
                type="button"
                onClick={() => setShowNote(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0A7EA4] hover:underline"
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
                  Catatan tindakan / keluhan (opsional)
                </label>
                <input
                  id="patient-note"
                  type="text"
                  placeholder="Contoh: Scaling rutin, kontrol behel"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-xl border border-black/[0.1] bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-[#1D1D1F] outline-none transition focus:border-[#0A7EA4] focus:bg-white"
                />
              </div>
            )}
          </div>

          {/* Smart default status visible */}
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

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#6E6E73] transition hover:bg-[#F2F2F7] hover:text-[#1D1D1F]"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="rounded-xl bg-[#0A7EA4] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#08698A] disabled:cursor-not-allowed disabled:opacity-45"
            >
              Simpan Janji
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
