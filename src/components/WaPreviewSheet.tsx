import { useEffect, useState } from 'react';
import { CheckCheck, ExternalLink, Send, Sparkles, Trash2, X } from 'lucide-react';
import type { Appointment, ClinicSettings, Doctor } from '../types';
import { buildReminderMessage, buildWaDeepLink } from '../utils/whatsapp';
import { formatIndonesianDate } from '../utils/date';

interface WaPreviewSheetProps {
  appointment: Appointment | null;
  doctor: Doctor | null;
  settings: ClinicSettings;
  onClose: () => void;
  onSendSimulated: (appointmentId: string) => void;
  onSimulateReply: (appointmentId: string, reply: '1' | '2') => void;
  onCancelAppointment: (appointmentId: string) => void;
}

export function WaPreviewSheet({
  appointment,
  doctor,
  settings,
  onClose,
  onSendSimulated,
  onSimulateReply,
  onCancelAppointment,
}: WaPreviewSheetProps) {
  const [messageText, setMessageText] = useState('');
  const [confirmCancel, setConfirmCancel] = useState(false);

  useEffect(() => {
    if (!appointment || !doctor) return;
    setConfirmCancel(false);
    setMessageText(
      buildReminderMessage({
        template: settings.reminders.reminderTemplate,
        patientName: appointment.patientName,
        doctorName: doctor.name,
        clinicName: settings.clinicName,
        dayOffset: appointment.dayOffset,
        time: appointment.time,
      }),
    );
  }, [appointment, doctor, settings]);

  if (!appointment || !doctor) return null;

  const waUrl = buildWaDeepLink(appointment.phone, messageText);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="wa-preview-title"
        className="animate-slide-up flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-h-[88dvh] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-black/15" />
        </div>

        <div className="flex shrink-0 items-center justify-between border-b border-black/[0.06] px-5 py-3.5 sm:py-4">
          <div className="min-w-0 pr-2">
            <h2 id="wa-preview-title" className="truncate text-lg font-semibold text-[#1D1D1F]">
              Kirim WA ke {appointment.patientName}
            </h2>
            <p className="truncate text-xs text-[#6E6E73]">
              {doctor.name} · {formatIndonesianDate(appointment.dayOffset)} pukul {appointment.time}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F2F7] text-[#6E6E73] transition hover:bg-[#E5E5EA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="safe-sheet-bottom flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {/* WhatsApp bubble preview & editable */}
          <div className="rounded-2xl bg-[#EFEAE2] p-3.5">
            <div className="rounded-2xl rounded-tr-sm bg-[#DCF8C6] p-3 shadow-xs">
              <textarea
                aria-label="Isi pesan WhatsApp"
                rows={6}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="w-full resize-none bg-transparent text-base leading-relaxed text-[#111B21] outline-none sm:text-[13px]"
              />
              <div className="mt-1 flex items-center justify-end gap-1 text-[11px] text-[#54656F]">
                <span>Siap dikirim ke {appointment.phone}</span>
                <CheckCheck className="h-3.5 w-3.5 text-[#34B7F1]" />
              </div>
            </div>
          </div>

          {/* Primary actions */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                onSendSimulated(appointment.id);
                onClose();
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#15803D] active:scale-[0.98]"
            >
              <Send className="h-4 w-4" />
              <span>Kirim Otomatis (Demo)</span>
            </button>

            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => onSendSimulated(appointment.id)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-black/[0.1] bg-white px-4 py-2.5 text-sm font-medium text-[#1D1D1F] transition hover:bg-[#F5F5F7]"
            >
              <ExternalLink className="h-4 w-4 text-[#16A34A]" />
              <span>Buka di WhatsApp</span>
            </a>
          </div>

          {/* Interactive demo simulator */}
          <div className="rounded-2xl border border-black/[0.06] bg-[#FAFAFC] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-[#1D1D1F]">
              <Sparkles className="h-3.5 w-3.5 text-[#0A7EA4]" />
              <span>Coba lihat saat pasien membalas di WhatsApp:</span>
            </div>
            <p className="mt-0.5 text-xs text-[#6E6E73]">
              Status di layar jadwal otomatis berubah tanpa admin perlu catat ulang.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
              <button
                type="button"
                onClick={() => {
                  onSimulateReply(appointment.id, '1');
                  onClose();
                }}
                className="min-h-[40px] rounded-xl border border-[#16A34A]/30 bg-[#F0FDF4] px-3 py-1.5 text-xs font-medium text-[#166534] transition hover:bg-[#DCFCE7] sm:min-h-0"
              >
                Pasien balas "1" (Hadir)
              </button>
              <button
                type="button"
                onClick={() => {
                  onSimulateReply(appointment.id, '2');
                  onClose();
                }}
                className="min-h-[40px] rounded-xl border border-[#F59E0B]/35 bg-[#FFFBEB] px-3 py-1.5 text-xs font-medium text-[#92400E] transition hover:bg-[#FEF3C7] sm:min-h-0"
              >
                Pasien balas "2" (Minta ubah jadwal)
              </button>
            </div>
          </div>

          {/* Quiet destructive action at bottom */}
          <div className="border-t border-black/[0.06] pt-3">
            {!confirmCancel ? (
              <button
                type="button"
                onClick={() => setConfirmCancel(true)}
                className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#DC2626] opacity-85 transition hover:opacity-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Batalkan janji pasien ini</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#FEF2F2] px-3.5 py-2.5">
                <span className="text-xs text-[#991B1B]">
                  Hapus janji {appointment.patientName} dari jadwal?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmCancel(false)}
                    className="min-h-[36px] rounded-lg px-2.5 py-1 text-xs font-medium text-[#6E6E73] hover:bg-white"
                  >
                    Tidak
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onCancelAppointment(appointment.id);
                      onClose();
                    }}
                    className="min-h-[36px] rounded-lg bg-[#DC2626] px-3 py-1 text-xs font-semibold text-white hover:bg-[#B91C1C]"
                  >
                    Ya, Batalkan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
