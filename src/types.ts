export type AppointmentStatus =
  | 'confirmed'
  | 'waiting'
  | 'needs_notice'
  | 'reschedule_sent'
  | 'completed'
  | 'cancelled';

export type DayOffset = 0 | 1 | 2;

export type UnavailableReason = 'absent' | 'delayed_30' | 'moved_tomorrow';

export type UnavailableOffer = 'tomorrow_same_time' | 'other_doctor' | 'choose_later';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  slots: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  dayOffset: DayOffset;
  time: string;
  patientName: string;
  phone: string;
  note?: string;
  status: AppointmentStatus;
  reminderSentAt?: string;
  lastWaSummary?: string;
}

export interface DoctorDayAlert {
  doctorId: string;
  dayOffset: DayOffset;
  reason: UnavailableReason;
  notifiedCount: number;
  createdAt: string;
}

export interface ReminderSettings {
  hMinusOneEnabled: boolean;
  hMinusOneTime: string;
  hMinusTwoHoursEnabled: boolean;
  reminderTemplate: string;
}

export interface ClinicSettings {
  clinicName: string;
  clinicWhatsapp: string;
  /** Flexible label for the practitioner, e.g. "Dokter", "Terapis", "Ahli Gizi", "Fisioterapis" */
  providerLabel: string;
  /** Flexible label for the attendee, e.g. "pasien", "klien" */
  clientLabel: string;
  reminders: ReminderSettings;
}

export interface ClinicState {
  settings: ClinicSettings;
  doctors: Doctor[];
  appointments: Appointment[];
  doctorAlerts: DoctorDayAlert[];
}
