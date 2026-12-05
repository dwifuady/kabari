import { describe, expect, it } from 'vitest';
import { buildStateFromPreset, CLINIC_PRESETS } from '../data/presets';
import { createSeedState } from '../data/seed';
import {
  addAppointmentToState,
  applyDoctorUnavailableBatch,
  getAvailableSlotsForDoctor,
  getDaySummary,
  simulatePatientReplyInState,
} from './clinicLogic';

describe('clinicLogic', () => {
  it('computes accurate day summary counts', () => {
    const state = createSeedState();
    const summary = getDaySummary(state.appointments, 0);
    expect(summary.total).toBe(10);
    expect(summary.confirmed).toBe(4);
    expect(summary.completed).toBe(1);
    expect(summary.waiting).toBe(4);
    expect(summary.attention).toBe(1);
  });

  it('excludes taken slots from available doctor slots', () => {
    const state = createSeedState();
    const rina = state.doctors[0];
    const freeToday = getAvailableSlotsForDoctor(rina, state.appointments, 0);
    expect(freeToday).not.toContain('09:00');
    expect(freeToday).not.toContain('10:00');
    expect(freeToday).toContain('09:30');
  });

  it('adds a new appointment with default waiting status and auto WA summary', () => {
    const state = createSeedState();
    const { nextState, created } = addAppointmentToState(state, {
      doctorId: 'doc-rina',
      dayOffset: 0,
      time: '09:30',
      patientName: 'Andi Wijaya',
      phone: '081299990000',
    });
    expect(nextState.appointments.length).toBe(state.appointments.length + 1);
    expect(created.status).toBe('waiting');
    expect(created.phone).toBe('0812-9999-0000');
    expect(created.lastWaSummary).toContain('Otomatis kirim WA');
  });

  it('updates status automatically when simulating patient WA replies', () => {
    const state = createSeedState();
    const afterYes = simulatePatientReplyInState(state, 'apt-3', '1');
    expect(afterYes.appointments.find((a) => a.id === 'apt-3')?.status).toBe('confirmed');

    const afterReschedule = simulatePatientReplyInState(state, 'apt-3', '2');
    expect(afterReschedule.appointments.find((a) => a.id === 'apt-3')?.status).toBe('needs_notice');
  });

  it('marks affected appointments and records doctor alert in batch unavailable flow', () => {
    const state = createSeedState();
    const targetIds = ['apt-2', 'apt-3', 'apt-4', 'apt-5'];
    const next = applyDoctorUnavailableBatch(state, {
      doctorId: 'doc-rina',
      dayOffset: 0,
      appointmentIds: targetIds,
      reason: 'absent',
      offer: 'tomorrow_same_time',
    });

    for (const id of targetIds) {
      const apt = next.appointments.find((a) => a.id === id);
      expect(apt?.status).toBe('reschedule_sent');
      expect(apt?.lastWaSummary).toContain('dokter berhalangan');
    }
    expect(next.doctorAlerts).toHaveLength(1);
    expect(next.doctorAlerts[0].notifiedCount).toBe(4);
  });

  it('builds valid tailored demo states for all 10 Cilangkap/Depok clinic presets', () => {
    const slugs = Object.keys(CLINIC_PRESETS);
    expect(slugs).toHaveLength(10);

    for (const slug of slugs) {
      const state = buildStateFromPreset(CLINIC_PRESETS[slug]);
      expect(state.doctors.length).toBeGreaterThanOrEqual(2);
      expect(state.appointments.length).toBeGreaterThanOrEqual(7);
      expect(state.settings.providerLabel.length).toBeGreaterThan(0);
    }

    const familyKids = buildStateFromPreset(CLINIC_PRESETS['family-kids']);
    expect(familyKids.settings.providerLabel).toBe('Terapis');

    const nutripaf = buildStateFromPreset(CLINIC_PRESETS['nutripaf']);
    expect(nutripaf.settings.providerLabel).toBe('Ahli Gizi');
    expect(nutripaf.settings.clientLabel).toBe('klien');
    expect(nutripaf.doctors[0].name).toContain('Pafitri');
  });
});
