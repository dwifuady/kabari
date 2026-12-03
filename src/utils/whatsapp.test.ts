import { describe, expect, it } from 'vitest';
import {
  buildDoctorUnavailableMessage,
  buildReminderMessage,
  buildWaDeepLink,
  DEFAULT_REMINDER_TEMPLATE,
  formatDisplayPhone,
  normalizePhoneToWa,
} from './whatsapp';

describe('whatsapp utilities', () => {
  it('normalizes Indonesian phone formats to 62xxx', () => {
    expect(normalizePhoneToWa('0812-3456-7890')).toBe('6281234567890');
    expect(normalizePhoneToWa('+62 813 2201 9941')).toBe('6281322019941');
    expect(normalizePhoneToWa('85741023388')).toBe('6285741023388');
  });

  it('formats display phone nicely', () => {
    expect(formatDisplayPhone('+6281234567890')).toBe('0812-3456-7890');
  });

  it('builds a valid wa.me deep link', () => {
    const link = buildWaDeepLink('0812-0000-1111', 'Halo Kak Budi');
    expect(link).toBe('https://wa.me/6281200001111?text=Halo%20Kak%20Budi');
  });

  it('populates reminder template placeholders', () => {
    const text = buildReminderMessage({
      template: DEFAULT_REMINDER_TEMPLATE,
      patientName: 'Budi Santoso',
      doctorName: 'drg. Rina Wijaya',
      clinicName: 'Klinik Gigi Senyum',
      dayOffset: 1,
      time: '10:00',
      baseDate: new Date(2026, 11, 3),
    });
    expect(text).toContain('Halo Kak Budi Santoso');
    expect(text).toContain('Klinik Gigi Senyum');
    expect(text).toContain('drg. Rina Wijaya');
    expect(text).toContain('10:00');
  });

  it('builds doctor unavailable messages for all 3 presets', () => {
    const base = new Date(2026, 11, 3);

    const absentMsg = buildDoctorUnavailableMessage({
      patientName: 'Ayu',
      doctorName: 'drg. Rina',
      clinicName: 'Klinik Senyum',
      dayOffset: 0,
      time: '11:00',
      reason: 'absent',
      offer: 'other_doctor',
      substituteDoctorName: 'drg. Hendra',
      baseDate: base,
    });
    expect(absentMsg).toContain('mendadak berhalangan');
    expect(absentMsg).toContain('drg. Hendra');

    const delayMsg = buildDoctorUnavailableMessage({
      patientName: 'Ayu',
      doctorName: 'drg. Rina',
      clinicName: 'Klinik Senyum',
      dayOffset: 0,
      time: '11:00',
      reason: 'delayed_30',
      offer: 'choose_later',
      baseDate: base,
    });
    expect(delayMsg).toContain('11:30');

    const movedMsg = buildDoctorUnavailableMessage({
      patientName: 'Ayu',
      doctorName: 'drg. Rina',
      clinicName: 'Klinik Senyum',
      dayOffset: 0,
      time: '11:00',
      reason: 'moved_tomorrow',
      offer: 'tomorrow_same_time',
      baseDate: base,
    });
    expect(movedMsg).toContain('dipindahkan ke besok');
  });
});
