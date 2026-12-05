import type {
  Appointment,
  AppointmentStatus,
  ClinicState,
  DayOffset,
  Doctor,
  UnavailableOffer,
  UnavailableReason,
} from '../types';
import { formatShortTimeNow } from '../utils/date';
import { formatDisplayPhone } from '../utils/whatsapp';

export interface DaySummary {
  total: number;
  confirmed: number;
  waiting: number;
  attention: number;
  completed: number;
}

export function sortAppointmentsByTime(appointments: Appointment[]): Appointment[] {
  return [...appointments].sort((a, b) => a.time.localeCompare(b.time));
}

export function getDaySummary(appointments: Appointment[], dayOffset: DayOffset): DaySummary {
  const dayItems = appointments.filter(
    (item) => item.dayOffset === dayOffset && item.status !== 'cancelled',
  );
  return {
    total: dayItems.length,
    confirmed: dayItems.filter((item) => item.status === 'confirmed').length,
    waiting: dayItems.filter((item) => item.status === 'waiting').length,
    attention: dayItems.filter(
      (item) => item.status === 'needs_notice' || item.status === 'reschedule_sent',
    ).length,
    completed: dayItems.filter((item) => item.status === 'completed').length,
  };
}

export function getAvailableSlotsForDoctor(
  doctor: Doctor,
  appointments: Appointment[],
  dayOffset: DayOffset,
): string[] {
  const taken = new Set(
    appointments
      .filter(
        (item) =>
          item.doctorId === doctor.id &&
          item.dayOffset === dayOffset &&
          item.status !== 'cancelled',
      )
      .map((item) => item.time),
  );
  return doctor.slots.filter((slot) => !taken.has(slot));
}

export interface AddAppointmentInput {
  doctorId: string;
  dayOffset: DayOffset;
  time: string;
  patientName: string;
  phone: string;
  note?: string;
}

export function addAppointmentToState(
  state: ClinicState,
  input: AddAppointmentInput,
): { nextState: ClinicState; created: Appointment } {
  const { hMinusOneEnabled, hMinusOneTime, hMinusTwoHoursEnabled } = state.settings.reminders;
  let autoSummary = 'Pengingat WA otomatis siap';
  if (hMinusOneEnabled && hMinusTwoHoursEnabled) {
    autoSummary = `Otomatis kirim WA H-1 (${hMinusOneTime}) & H-2 jam`;
  } else if (hMinusOneEnabled) {
    autoSummary = `Otomatis kirim WA H-1 (${hMinusOneTime})`;
  } else if (hMinusTwoHoursEnabled) {
    autoSummary = 'Otomatis kirim WA H-2 jam';
  }

  const created: Appointment = {
    id: `apt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    doctorId: input.doctorId,
    dayOffset: input.dayOffset,
    time: input.time,
    patientName: input.patientName.trim(),
    phone: formatDisplayPhone(input.phone),
    note: input.note?.trim() || undefined,
    status: 'waiting',
    lastWaSummary: autoSummary,
  };

  return {
    created,
    nextState: {
      ...state,
      appointments: [...state.appointments, created],
    },
  };
}

export function updateAppointmentStatusInState(
  state: ClinicState,
  appointmentId: string,
  status: AppointmentStatus,
  lastWaSummary?: string,
): ClinicState {
  return {
    ...state,
    appointments: state.appointments.map((item) =>
      item.id === appointmentId
        ? {
            ...item,
            status,
            lastWaSummary: lastWaSummary ?? item.lastWaSummary,
          }
        : item,
    ),
  };
}

export function markReminderSentInState(
  state: ClinicState,
  appointmentId: string,
  now: Date = new Date(),
): ClinicState {
  const sentStamp = `Hari ini ${formatShortTimeNow(now)}`;
  return {
    ...state,
    appointments: state.appointments.map((item) =>
      item.id === appointmentId
        ? {
            ...item,
            reminderSentAt: sentStamp,
            status: item.status === 'needs_notice' ? 'waiting' : item.status,
            lastWaSummary: `Pengingat WA terkirim (${sentStamp})`,
          }
        : item,
    ),
  };
}

export function simulatePatientReplyInState(
  state: ClinicState,
  appointmentId: string,
  reply: '1' | '2',
  now: Date = new Date(),
): ClinicState {
  const stamp = formatShortTimeNow(now);
  const clientCap =
    state.settings.clientLabel.charAt(0).toUpperCase() +
    state.settings.clientLabel.slice(1).toLowerCase();
  return {
    ...state,
    appointments: state.appointments.map((item) => {
      if (item.id !== appointmentId) return item;
      if (reply === '1') {
        return {
          ...item,
          status: 'confirmed',
          lastWaSummary: `${clientCap} balas "1" · Konfirmasi hadir (${stamp})`,
        };
      }
      return {
        ...item,
        status: 'needs_notice',
        lastWaSummary: `${clientCap} balas "2" · Minta ubah jadwal (${stamp})`,
      };
    }),
  };
}

export interface DoctorUnavailableBatchInput {
  doctorId: string;
  dayOffset: DayOffset;
  appointmentIds: string[];
  reason: UnavailableReason;
  offer: UnavailableOffer;
  now?: Date;
}

export function applyDoctorUnavailableBatch(
  state: ClinicState,
  input: DoctorUnavailableBatchInput,
): ClinicState {
  const affectedSet = new Set(input.appointmentIds);
  const stamp = formatShortTimeNow(input.now);
  const providerLower = state.settings.providerLabel.toLowerCase();

  const summaryByReason: Record<UnavailableReason, string> = {
    absent: `Dikabari WA: ${providerLower} berhalangan (${stamp})`,
    delayed_30: `Dikabari WA: ${providerLower} mundur 30 mnt (${stamp})`,
    moved_tomorrow: `Dikabari WA: dipindah ke besok (${stamp})`,
  };

  const nextAppointments = state.appointments.map((item) => {
    if (!affectedSet.has(item.id)) return item;
    return {
      ...item,
      status: input.reason === 'delayed_30' ? item.status : ('reschedule_sent' as const),
      reminderSentAt: `Hari ini ${stamp}`,
      lastWaSummary: summaryByReason[input.reason],
    };
  });

  const filteredAlerts = state.doctorAlerts.filter(
    (alert) => !(alert.doctorId === input.doctorId && alert.dayOffset === input.dayOffset),
  );

  return {
    ...state,
    appointments: nextAppointments,
    doctorAlerts: [
      ...filteredAlerts,
      {
        doctorId: input.doctorId,
        dayOffset: input.dayOffset,
        reason: input.reason,
        notifiedCount: input.appointmentIds.length,
        createdAt: `Hari ini ${stamp}`,
      },
    ],
  };
}

export function clearDoctorAlertInState(
  state: ClinicState,
  doctorId: string,
  dayOffset: DayOffset,
): ClinicState {
  return {
    ...state,
    doctorAlerts: state.doctorAlerts.filter(
      (alert) => !(alert.doctorId === doctorId && alert.dayOffset === dayOffset),
    ),
  };
}
