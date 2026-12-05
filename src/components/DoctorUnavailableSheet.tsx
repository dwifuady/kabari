import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCheck,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Send,
  X,
} from 'lucide-react';
import type {
  Appointment,
  ClinicSettings,
  DayOffset,
  Doctor,
  UnavailableOffer,
  UnavailableReason,
} from '../types';
import { sortAppointmentsByTime } from '../store/clinicLogic';
import { buildDoctorUnavailableMessage, buildWaDeepLink } from '../utils/whatsapp';
import { getDayTabLabel } from '../utils/date';

interface DoctorUnavailableSheetProps {
  doctor: Doctor | null;
  allDoctors: Doctor[];
  dayOffset: DayOffset;
  appointments: Appointment[];
  settings: ClinicSettings;
  onClose: () => void;
  onConfirmSend: (
    doctorId: string,
    dayOffset: DayOffset,
    appointmentIds: string[],
    reason: UnavailableReason,
    offer: UnavailableOffer,
  ) => void;
}

export function DoctorUnavailableSheet({
  doctor,
  allDoctors,
  dayOffset,
  appointments,
  settings,
  onClose,
  onConfirmSend,
}: DoctorUnavailableSheetProps) {
  const [reason, setReason] = useState<UnavailableReason>('absent');
  const [offer, setOffer] = useState<UnavailableOffer>('tomorrow_same_time');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [sendingPhase, setSendingPhase] = useState<'idle' | 'sending' | 'done'>('idle');
  const [sentProgress, setSentProgress] = useState(0);

  const affectedAppointments = doctor
    ? sortAppointmentsByTime(
        appointments.filter(
          (item) =>
            item.doctorId === doctor.id &&
            item.dayOffset === dayOffset &&
            item.status !== 'completed' &&
            item.status !== 'cancelled',
        ),
      )
    : [];

  const otherDoctor = doctor ? allDoctors.find((d) => d.id !== doctor.id) : undefined;
  const providerLower = settings.providerLabel.toLowerCase();
  const clientLower = settings.clientLabel.toLowerCase();
  const clientCap = clientLower.charAt(0).toUpperCase() + clientLower.slice(1);

  const reasonOptions: { id: UnavailableReason; title: string; subtitle: string }[] = [
    {
      id: 'absent',
      title: 'Mendadak berhalangan',
      subtitle: `${settings.providerLabel} izin / tidak bisa hadir hari ini`,
    },
    {
      id: 'delayed_30',
      title: 'Terlambat 30 menit',
      subtitle: `Jadwal mundur, ${clientLower} tetap bisa datang`,
    },
    {
      id: 'moved_tomorrow',
      title: 'Pindah ke besok',
      subtitle: 'Tawarkan jam yang sama untuk besok',
    },
  ];

  useEffect(() => {
    if (!doctor) return;
    setReason('absent');
    setOffer('tomorrow_same_time');
    setSendingPhase('idle');
    setSentProgress(0);
    setSelectedIds(affectedAppointments.map((item) => item.id));
  }, [doctor?.id, dayOffset]);

  if (!doctor) return null;

  const selectedAppointments = affectedAppointments.filter((item) => selectedIds.includes(item.id));
  const previewPatient = selectedAppointments[0] ?? affectedAppointments[0];

  const previewText = previewPatient
    ? buildDoctorUnavailableMessage({
        patientName: previewPatient.patientName,
        doctorName: doctor.name,
        clinicName: settings.clinicName,
        dayOffset,
        time: previewPatient.time,
        reason,
        offer,
        substituteDoctorName: otherDoctor?.name,
      })
    : '';

  const togglePatient = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSendAll = () => {
    if (selectedIds.length === 0) return;
    setSendingPhase('sending');
    setSentProgress(0);

    const total = selectedIds.length;
    let current = 0;

    const tick = () => {
      current += 1;
      setSentProgress(current);
      if (current < total) {
        window.setTimeout(tick, 220);
      } else {
        window.setTimeout(() => {
          onConfirmSend(doctor.id, dayOffset, selectedIds, reason, offer);
          setSendingPhase('done');
        }, 180);
      }
    };

    window.setTimeout(tick, 220);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={sendingPhase === 'sending' ? undefined : onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="unavailable-title"
        className="animate-slide-up flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-h-[88dvh] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-black/15" />
        </div>

        <div className="flex shrink-0 items-center justify-between border-b border-black/[0.06] px-5 py-3.5 sm:py-4">
          <div className="flex min-w-0 items-center gap-2.5 pr-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="unavailable-title"
                className="truncate text-base font-semibold text-[#1D1D1F] sm:text-lg"
              >
                Kabari {clientCap} {doctor.name}
              </h2>
              <p className="text-xs text-[#6E6E73]">
                {getDayTabLabel(dayOffset)} · {affectedAppointments.length} {clientLower} terjadwal
              </p>
            </div>
          </div>

          {sendingPhase !== 'sending' && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F2F7] text-[#6E6E73] transition hover:bg-[#E5E5EA]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {sendingPhase === 'done' ? (
          <div className="safe-sheet-bottom flex-1 space-y-5 overflow-y-auto px-5 py-6">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-3 text-lg font-semibold text-[#1D1D1F]">
                {selectedAppointments.length} {clientLower} berhasil dikabari
              </h3>
              <p className="mt-1 max-w-sm text-sm text-[#6E6E73]">
                Tidak ada {clientLower} yang telanjur datang tanpa kabar. Status mereka di jadwal
                sudah diperbarui otomatis.
              </p>
            </div>

            <div className="rounded-2xl border border-black/[0.06] bg-[#FAFAFC] p-3.5">
              <p className="mb-2 text-xs font-medium text-[#6E6E73]">
                Ingin uji kirim lewat WhatsApp asli di HP/Web?
              </p>
              <div className="space-y-1.5">
                {selectedAppointments.map((apt) => {
                  const text = buildDoctorUnavailableMessage({
                    patientName: apt.patientName,
                    doctorName: doctor.name,
                    clinicName: settings.clinicName,
                    dayOffset,
                    time: apt.time,
                    reason,
                    offer,
                    substituteDoctorName: otherDoctor?.name,
                  });
                  return (
                    <div
                      key={apt.id}
                      className="flex min-h-[42px] items-center justify-between rounded-xl bg-white px-3 py-2 text-xs"
                    >
                      <div>
                        <span className="font-medium text-[#1D1D1F]">{apt.patientName}</span>
                        <span className="ml-2 text-[#6E6E73]">{apt.time}</span>
                      </div>
                      <a
                        href={buildWaDeepLink(apt.phone, text)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#16A34A] hover:underline"
                      >
                        <span>Buka WA</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] w-full rounded-xl bg-[#1D1D1F] py-2.5 text-sm font-semibold text-white transition hover:bg-black"
            >
              Selesai
            </button>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              <div className="space-y-2">
                <span className="text-xs font-medium text-[#6E6E73]">
                  1. Pilih kondisi {providerLower}
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {reasonOptions.map((option) => {
                    const active = reason === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        disabled={sendingPhase === 'sending'}
                        onClick={() => setReason(option.id)}
                        className={`rounded-2xl border p-3 text-left transition ${
                          active
                            ? 'border-[#0A7EA4] bg-[#0A7EA4]/8 ring-1 ring-[#0A7EA4]/20'
                            : 'border-black/[0.08] bg-white hover:bg-[#FAFAFC]'
                        }`}
                      >
                        <div className="text-xs font-semibold text-[#1D1D1F]">{option.title}</div>
                        <div className="mt-0.5 text-[11px] leading-snug text-[#6E6E73]">
                          {option.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {reason === 'absent' && (
                <div className="space-y-2">
                  <span className="text-xs font-medium text-[#6E6E73]">
                    2. Solusi yang ditawarkan ke {clientLower}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={sendingPhase === 'sending'}
                      onClick={() => setOffer('tomorrow_same_time')}
                      className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium transition sm:min-h-0 ${
                        offer === 'tomorrow_same_time'
                          ? 'border-[#0A7EA4] bg-[#0A7EA4] text-white'
                          : 'border-black/[0.08] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]'
                      }`}
                    >
                      Pindah besok di jam sama
                    </button>
                    {otherDoctor && (
                      <button
                        type="button"
                        disabled={sendingPhase === 'sending'}
                        onClick={() => setOffer('other_doctor')}
                        className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium transition sm:min-h-0 ${
                          offer === 'other_doctor'
                            ? 'border-[#0A7EA4] bg-[#0A7EA4] text-white'
                            : 'border-black/[0.08] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]'
                        }`}
                      >
                        Alihkan ke {otherDoctor.name}
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={sendingPhase === 'sending'}
                      onClick={() => setOffer('choose_later')}
                      className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium transition sm:min-h-0 ${
                        offer === 'choose_later'
                          ? 'border-[#0A7EA4] bg-[#0A7EA4] text-white'
                          : 'border-black/[0.08] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]'
                      }`}
                    >
                      Minta {clientLower} pilih jam baru
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#6E6E73]">
                    {clientCap} yang akan dikabari ({selectedIds.length}/
                    {affectedAppointments.length})
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {affectedAppointments.map((apt) => {
                    const checked = selectedIds.includes(apt.id);
                    return (
                      <button
                        key={apt.id}
                        type="button"
                        disabled={sendingPhase === 'sending'}
                        onClick={() => togglePatient(apt.id)}
                        className={`flex min-h-[42px] items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition sm:min-h-0 ${
                          checked
                            ? 'border-[#0A7EA4]/35 bg-[#F0F9FF]/70 text-[#1D1D1F]'
                            : 'border-black/[0.06] bg-[#FAFAFC] text-[#8E8E93]'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="font-semibold tabular-nums">{apt.time}</span>
                          <span className="ml-2 truncate font-medium">{apt.patientName}</span>
                        </div>
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-md border ${
                            checked
                              ? 'border-[#0A7EA4] bg-[#0A7EA4] text-white'
                              : 'border-black/20 bg-white'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {previewPatient && (
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-[#6E6E73]">
                    Contoh pesan WA (otomatis menyesuaikan nama &amp; jam tiap {clientLower})
                  </span>
                  <div className="rounded-2xl bg-[#EFEAE2] p-3">
                    <div className="whitespace-pre-line rounded-2xl rounded-tr-sm bg-[#DCF8C6] p-3 text-xs leading-relaxed text-[#111B21] shadow-xs">
                      {previewText}
                      <div className="mt-1.5 flex items-center justify-end gap-1 text-[10px] text-[#54656F]">
                        <span>Contoh untuk {previewPatient.patientName}</span>
                        <CheckCheck className="h-3.5 w-3.5 text-[#34B7F1]" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="safe-sheet-bottom flex shrink-0 items-center justify-end gap-2 border-t border-black/[0.06] bg-white px-5 pt-3">
              <button
                type="button"
                disabled={sendingPhase === 'sending'}
                onClick={onClose}
                className="min-h-[44px] rounded-xl px-4 py-2.5 text-sm font-medium text-[#6E6E73] transition hover:bg-[#F2F2F7]"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={selectedIds.length === 0 || sendingPhase === 'sending'}
                onClick={handleSendAll}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#15803D] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-initial"
              >
                {sendingPhase === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>
                      Mengirim {sentProgress}/{selectedIds.length}...
                    </span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>
                      Kabari {selectedIds.length} {clientCap} via WA
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
