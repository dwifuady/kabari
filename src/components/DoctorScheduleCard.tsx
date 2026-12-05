import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  MessageCircle,
  Plus,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { Appointment, AppointmentStatus, Doctor, DoctorDayAlert } from '../types';
import { sortAppointmentsByTime } from '../store/clinicLogic';

interface DoctorScheduleCardProps {
  doctor: Doctor;
  appointments: Appointment[];
  alert?: DoctorDayAlert;
  providerLabel: string;
  clientLabel: string;
  onOpenWa: (appointment: Appointment) => void;
  onQuickStatus: (appointmentId: string, status: AppointmentStatus) => void;
  onSimulateConfirm: (appointmentId: string) => void;
  onOpenDoctorUnavailable: (doctor: Doctor) => void;
  onClearDoctorAlert: (doctorId: string) => void;
  onQuickAddForDoctor: (doctorId: string) => void;
}

const STATUS_META: Record<
  AppointmentStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  confirmed: {
    label: 'Terkonfirmasi',
    badgeClass: 'bg-[#DCFCE7] text-[#166534]',
    dotClass: 'bg-[#16A34A]',
  },
  waiting: {
    label: 'Menunggu balas',
    badgeClass: 'bg-[#FEF3C7] text-[#92400E]',
    dotClass: 'bg-[#D97706]',
  },
  needs_notice: {
    label: 'Perlu tindak lanjut',
    badgeClass: 'bg-[#FEE2E2] text-[#991B1B]',
    dotClass: 'bg-[#DC2626]',
  },
  reschedule_sent: {
    label: 'Info ubah jadwal',
    badgeClass: 'bg-[#E0F2FE] text-[#075985]',
    dotClass: 'bg-[#0284C7]',
  },
  completed: {
    label: 'Selesai',
    badgeClass: 'bg-[#F2F2F7] text-[#6E6E73]',
    dotClass: 'bg-[#8E8E93]',
  },
  cancelled: {
    label: 'Dibatalkan',
    badgeClass: 'bg-[#F2F2F7] text-[#8E8E93] line-through',
    dotClass: 'bg-[#C7C7CC]',
  },
};

export function DoctorScheduleCard({
  doctor,
  appointments,
  alert,
  providerLabel,
  clientLabel,
  onOpenWa,
  onQuickStatus,
  onSimulateConfirm,
  onOpenDoctorUnavailable,
  onClearDoctorAlert,
  onQuickAddForDoctor,
}: DoctorScheduleCardProps) {
  const sorted = sortAppointmentsByTime(appointments).filter((item) => item.status !== 'cancelled');
  const activeToNotify = sorted.filter((item) => item.status !== 'completed');
  const clientLower = clientLabel.toLowerCase();
  const providerLower = providerLabel.toLowerCase();

  return (
    <article className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex flex-col gap-3 border-b border-black/[0.05] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-[15px] font-semibold text-[#1D1D1F] sm:text-base">
              {doctor.name}
            </h2>
            <span className="shrink-0 rounded-full bg-[#F2F2F7] px-2 py-0.5 text-[11px] font-medium text-[#6E6E73]">
              {sorted.length} {clientLower}
            </span>
          </div>
          <p className="text-xs text-[#6E6E73]">{doctor.specialty}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onQuickAddForDoctor(doctor.id)}
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-black/[0.08] bg-white px-3 py-1.5 text-xs font-medium text-[#1D1D1F] transition hover:bg-[#F5F5F7] active:scale-[0.98] sm:min-h-0"
          >
            <Plus className="h-3.5 w-3.5 text-[#0A7EA4]" />
            <span>Tambah</span>
          </button>

          {activeToNotify.length > 0 && (
            <button
              type="button"
              onClick={() => onOpenDoctorUnavailable(doctor)}
              className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#F59E0B]/30 bg-[#FFFBEB] px-3 py-1.5 text-xs font-medium text-[#92400E] transition hover:bg-[#FEF3C7] active:scale-[0.98] sm:min-h-0 sm:flex-initial"
            >
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
              <span>{providerLabel} berhalangan</span>
            </button>
          )}
        </div>
      </div>

      {alert && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0284C7]/15 bg-[#F0F9FF] px-4 py-2.5 text-xs text-[#075985] sm:px-5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0284C7]" />
            <span>
              <strong>
                {alert.notifiedCount} {clientLower}
              </strong>{' '}
              sudah dikabari via WA ({alert.createdAt}).
            </span>
          </div>
          <button
            type="button"
            onClick={() => onClearDoctorAlert(doctor.id)}
            className="inline-flex items-center gap-1 font-medium text-[#0A7EA4] hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Kembali normal</span>
          </button>
        </div>
      )}

      {sorted.length === 0 ? (
        <div className="flex items-center justify-between px-4 py-5 text-sm text-[#6E6E73] sm:px-5">
          <span>
            Belum ada jadwal {clientLower} untuk {providerLower} ini.
          </span>
          <button
            type="button"
            onClick={() => onQuickAddForDoctor(doctor.id)}
            className="shrink-0 text-xs font-medium text-[#0A7EA4] hover:underline"
          >
            + Tambah janji
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-black/[0.05]">
          {sorted.map((appointment) => {
            const meta = STATUS_META[appointment.status];
            const isDone = appointment.status === 'completed';

            return (
              <li
                key={appointment.id}
                className={`flex flex-col gap-3 px-4 py-3.5 transition sm:flex-row sm:items-center sm:justify-between sm:px-5 ${
                  isDone ? 'bg-[#FAFAFC]' : 'hover:bg-[#FAFAFC]/80'
                }`}
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex w-13 shrink-0 flex-col items-center rounded-xl bg-[#F5F5F7] py-1.5 text-center sm:w-14">
                    <span
                      className={`text-sm font-semibold tabular-nums ${
                        isDone ? 'text-[#8E8E93]' : 'text-[#1D1D1F]'
                      }`}
                    >
                      {appointment.time}
                    </span>
                    <span className="text-[10px] text-[#8E8E93]">WIB</span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span
                        className={`text-[15px] font-medium ${
                          isDone ? 'text-[#6E6E73]' : 'text-[#1D1D1F]'
                        }`}
                      >
                        {appointment.patientName}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
                        {meta.label}
                      </span>
                    </div>

                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6E6E73]">
                      <span className="tabular-nums">{appointment.phone}</span>
                      {appointment.note && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{appointment.note}</span>
                        </>
                      )}
                    </div>

                    {appointment.lastWaSummary && (
                      <p className="mt-1 flex items-start gap-1.5 text-xs text-[#6E6E73]">
                        <Clock className="mt-0.5 h-3 w-3 shrink-0 text-[#8E8E93]" />
                        <span>{appointment.lastWaSummary}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:shrink-0">
                  {appointment.status === 'waiting' && (
                    <button
                      type="button"
                      onClick={() => onSimulateConfirm(appointment.id)}
                      title={`Simulasikan ${clientLower} membalas 1 (Hadir) di WhatsApp`}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#16A34A]/25 bg-[#F0FDF4] px-3 py-1.5 text-xs font-medium text-[#15803D] transition hover:bg-[#DCFCE7] active:scale-[0.98] sm:min-h-0 sm:flex-initial"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0" />
                      <span>Simulasi hadir</span>
                    </button>
                  )}

                  {appointment.status === 'confirmed' && (
                    <button
                      type="button"
                      onClick={() => onQuickStatus(appointment.id, 'completed')}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-black/[0.08] bg-white px-3 py-1.5 text-xs font-medium text-[#1D1D1F] transition hover:bg-[#F2F2F7] active:scale-[0.98] sm:min-h-0 sm:flex-initial"
                    >
                      <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                      <span>Selesai</span>
                    </button>
                  )}

                  {!isDone && (
                    <button
                      type="button"
                      onClick={() => onOpenWa(appointment)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#16A34A] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#15803D] active:scale-[0.98] sm:min-h-0 sm:flex-initial"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>Kirim WA</span>
                    </button>
                  )}

                  {isDone && (
                    <button
                      type="button"
                      onClick={() => onQuickStatus(appointment.id, 'confirmed')}
                      className="min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-medium text-[#6E6E73] transition hover:bg-[#F2F2F7] hover:text-[#1D1D1F] sm:min-h-0"
                    >
                      Buka lagi
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
}
