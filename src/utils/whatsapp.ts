import type { DayOffset, UnavailableOffer, UnavailableReason } from '../types';
import { addMinutesToSlot, formatIndonesianDate, getDayTabLabel } from './date';

export const DEFAULT_REMINDER_TEMPLATE =
  'Halo Kak {nama}, mengingatkan jadwal di {klinik} bersama {praktisi} pada {hari} pukul {jam}.\n\nBalas:\n1 = Konfirmasi hadir\n2 = Minta ubah jadwal\n\nTerima kasih 🙏';

export function normalizePhoneToWa(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('62')) return digits;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

export function formatDisplayPhone(rawPhone: string): string {
  const wa = normalizePhoneToWa(rawPhone);
  if (!wa) return rawPhone.trim();
  if (wa.startsWith('62') && wa.length >= 10) {
    const local = `0${wa.slice(2)}`;
    return local.replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3');
  }
  return rawPhone.trim();
}

export function buildWaDeepLink(phone: string, message: string): string {
  const normalized = normalizePhoneToWa(phone);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${normalized}?text=${encoded}`;
}

export interface ReminderMessageInput {
  template: string;
  patientName: string;
  doctorName: string;
  clinicName: string;
  dayOffset: DayOffset;
  time: string;
  baseDate?: Date;
}

export function buildReminderMessage(input: ReminderMessageInput): string {
  const dayLabel = `${getDayTabLabel(input.dayOffset).toLowerCase()} (${formatIndonesianDate(
    input.dayOffset,
    input.baseDate,
  )})`;

  return input.template
    .replace(/\{nama\}/gi, input.patientName.trim())
    .replace(/\{dokter\}/gi, input.doctorName.trim())
    .replace(/\{praktisi\}/gi, input.doctorName.trim())
    .replace(/\{klinik\}/gi, input.clinicName.trim())
    .replace(/\{hari\}/gi, dayLabel)
    .replace(/\{jam\}/gi, input.time.trim());
}

export interface DoctorUnavailableMessageInput {
  patientName: string;
  doctorName: string;
  clinicName: string;
  dayOffset: DayOffset;
  time: string;
  reason: UnavailableReason;
  offer: UnavailableOffer;
  substituteDoctorName?: string;
  baseDate?: Date;
}

export function buildDoctorUnavailableMessage(input: DoctorUnavailableMessageInput): string {
  const dayText = getDayTabLabel(input.dayOffset).toLowerCase();
  const nextDateText = formatIndonesianDate(
    Math.min(input.dayOffset + 1, 2) as DayOffset,
    input.baseDate,
  );

  if (input.reason === 'delayed_30') {
    const newTime = addMinutesToSlot(input.time, 30);
    return (
      `Halo Kak ${input.patientName}, mohon maaf mengabarkan bahwa jadwal ${input.doctorName} di ${input.clinicName} ${dayText} mengalami keterlambatan sekitar 30 menit.\n\n` +
      `Jadwal Kakak diperkirakan mundur ke pukul ${newTime}. Jika ingin ubah jadwal, silakan balas pesan ini ya Kak. Terima kasih atas pengertiannya 🙏`
    );
  }

  if (input.reason === 'moved_tomorrow') {
    return (
      `Halo Kak ${input.patientName}, mohon maaf jadwal sesi bersama ${input.doctorName} di ${input.clinicName} ${dayText} pukul ${input.time} berhalangan dan dipindahkan ke besok (${nextDateText}) pukul ${input.time}.\n\n` +
      `Balas:\n1 = Cocok besok pukul ${input.time}\n2 = Pilih jam lain\n\nMohon maaf atas ketidaknyamanannya ya Kak 🙏`
    );
  }

  let offerLine =
    'Silakan balas jam yang paling nyaman untuk Kakak, nanti kami prioritaskan jadwal penggantinya.';

  if (input.offer === 'tomorrow_same_time') {
    offerLine = `Kami bisa pindahkan ke besok (${nextDateText}) pukul ${input.time}. Balas 1 jika cocok, atau 2 untuk pilih jam lain.`;
  } else if (input.offer === 'other_doctor' && input.substituteDoctorName) {
    offerLine = `Jika tetap ingin datang ${dayText} pukul ${input.time}, sesi Kakak bisa ditangani oleh ${input.substituteDoctorName}. Balas 1 jika berkenan, atau 2 untuk jadwal ulang.`;
  }

  return (
    `Halo Kak ${input.patientName}, mohon maaf sekali mengabarkan bahwa ${input.doctorName} mendadak berhalangan hadir ${dayText} di ${input.clinicName} (jadwal pukul ${input.time}).\n\n` +
    `${offerLine}\n\nTerima kasih atas pengertiannya 🙏`
  );
}
