import { useCallback, useEffect, useState } from 'react';
import { createSeedState } from '../data/seed';
import type {
  AppointmentStatus,
  ClinicSettings,
  ClinicState,
  DayOffset,
  Doctor,
  UnavailableOffer,
  UnavailableReason,
} from '../types';
import {
  addAppointmentToState,
  applyDoctorUnavailableBatch,
  clearDoctorAlertInState,
  markReminderSentInState,
  simulatePatientReplyInState,
  updateAppointmentStatusInState,
  type AddAppointmentInput,
} from './clinicLogic';

const STORAGE_KEY = 'kabari_clinic_demo_v1';
const LEGACY_STORAGE_KEY = 'temu_clinic_demo_v1';

export interface UndoToastState {
  id: number;
  message: string;
  previousState?: ClinicState;
}

function readClinicOverrideFromUrl(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  const params = new URLSearchParams(window.location.search);
  const klinik = params.get('klinik')?.trim();
  return klinik || undefined;
}

function loadInitialState(): ClinicState {
  const urlClinicOverride = readClinicOverrideFromUrl();
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ClinicState;
      if (parsed && parsed.settings && Array.isArray(parsed.doctors) && Array.isArray(parsed.appointments)) {
        if (urlClinicOverride) {
          return {
            ...parsed,
            settings: {
              ...parsed.settings,
              clinicName: urlClinicOverride,
            },
          };
        }
        return {
          ...parsed,
          doctorAlerts: Array.isArray(parsed.doctorAlerts) ? parsed.doctorAlerts : [],
        };
      }
    }
  } catch {
    // Fallback to seed state if localStorage is unavailable or corrupt.
  }
  return createSeedState(urlClinicOverride);
}

export function useClinicStore() {
  const [state, setState] = useState<ClinicState>(() => loadInitialState());
  const [toast, setToast] = useState<UndoToastState | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in private browsing mode.
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string, previousState?: ClinicState) => {
    setToast({ id: Date.now(), message, previousState });
  }, []);

  const triggerSavedNotice = useCallback(() => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  }, []);

  const undoLastAction = useCallback(() => {
    if (!toast?.previousState) return;
    setState(toast.previousState);
    setToast(null);
  }, [toast]);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const addAppointment = useCallback(
    (input: AddAppointmentInput) => {
      setState((prev) => {
        const { nextState, created } = addAppointmentToState(prev, input);
        showToast(`Janji ${created.patientName} (${created.time}) ditambahkan`, prev);
        return nextState;
      });
    },
    [showToast],
  );

  const updateAppointmentStatus = useCallback(
    (appointmentId: string, status: AppointmentStatus, summaryLabel?: string) => {
      setState((prev) => {
        const target = prev.appointments.find((item) => item.id === appointmentId);
        const nextState = updateAppointmentStatusInState(prev, appointmentId, status, summaryLabel);
        if (target) {
          const statusLabels: Record<AppointmentStatus, string> = {
            confirmed: 'ditandai hadir',
            waiting: 'dikembalikan ke menunggu balas',
            needs_notice: 'ditandai perlu tindak lanjut',
            reschedule_sent: 'ditandai ubah jadwal',
            completed: 'ditandai selesai',
            cancelled: 'dibatalkan',
          };
          showToast(`${target.patientName} ${statusLabels[status]}`, prev);
        }
        return nextState;
      });
    },
    [showToast],
  );

  const sendReminder = useCallback(
    (appointmentId: string) => {
      setState((prev) => {
        const target = prev.appointments.find((item) => item.id === appointmentId);
        const nextState = markReminderSentInState(prev, appointmentId);
        if (target) {
          showToast(`Pengingat WA dikirim ke ${target.patientName}`, prev);
        }
        return nextState;
      });
    },
    [showToast],
  );

  const simulatePatientReply = useCallback(
    (appointmentId: string, reply: '1' | '2') => {
      setState((prev) => {
        const target = prev.appointments.find((item) => item.id === appointmentId);
        const nextState = simulatePatientReplyInState(prev, appointmentId, reply);
        if (target) {
          const msg =
            reply === '1'
              ? `${target.patientName} membalas "1" — otomatis terkonfirmasi`
              : `${target.patientName} membalas "2" — minta ubah jadwal`;
          showToast(msg, prev);
        }
        return nextState;
      });
    },
    [showToast],
  );

  const notifyDoctorUnavailable = useCallback(
    (
      doctorId: string,
      dayOffset: DayOffset,
      appointmentIds: string[],
      reason: UnavailableReason,
      offer: UnavailableOffer,
    ) => {
      setState((prev) => {
        const doctor = prev.doctors.find((d) => d.id === doctorId);
        const nextState = applyDoctorUnavailableBatch(prev, {
          doctorId,
          dayOffset,
          appointmentIds,
          reason,
          offer,
        });
        showToast(
          `${appointmentIds.length} pasien ${doctor?.name ?? 'dokter'} sudah dikabari via WA`,
          prev,
        );
        return nextState;
      });
    },
    [showToast],
  );

  const clearDoctorAlert = useCallback(
    (doctorId: string, dayOffset: DayOffset) => {
      setState((prev) => {
        const nextState = clearDoctorAlertInState(prev, doctorId, dayOffset);
        showToast('Status praktik dokter dikembalikan normal', prev);
        return nextState;
      });
    },
    [showToast],
  );

  const updateSettings = useCallback(
    (patch: Partial<ClinicSettings>) => {
      setState((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          ...patch,
          reminders: {
            ...prev.settings.reminders,
            ...(patch.reminders ?? {}),
          },
        },
      }));
      triggerSavedNotice();
    },
    [triggerSavedNotice],
  );

  const addDoctor = useCallback(
    (name: string, specialty: string) => {
      const trimmedName = name.trim();
      if (!trimmedName) return;
      const newDoctor: Doctor = {
        id: `doc-${Date.now()}`,
        name: trimmedName,
        specialty: specialty.trim() || 'Dokter Praktik',
        slots: ['09:00', '10:00', '11:00', '13:30', '14:30', '15:30', '16:30'],
      };
      setState((prev) => ({
        ...prev,
        doctors: [...prev.doctors, newDoctor],
      }));
      triggerSavedNotice();
    },
    [triggerSavedNotice],
  );

  const removeDoctor = useCallback(
    (doctorId: string) => {
      setState((prev) => {
        if (prev.doctors.length <= 1) return prev;
        const target = prev.doctors.find((d) => d.id === doctorId);
        const nextState: ClinicState = {
          ...prev,
          doctors: prev.doctors.filter((d) => d.id !== doctorId),
          appointments: prev.appointments.filter((a) => a.doctorId !== doctorId),
          doctorAlerts: prev.doctorAlerts.filter((a) => a.doctorId !== doctorId),
        };
        if (target) {
          showToast(`${target.name} dihapus dari daftar dokter`, prev);
        }
        return nextState;
      });
    },
    [showToast],
  );

  const resetDemoData = useCallback(() => {
    setState((prev) => {
      const fresh = createSeedState(prev.settings.clinicName);
      showToast('Data demo dikembalikan seperti awal', prev);
      return fresh;
    });
  }, [showToast]);

  return {
    state,
    toast,
    savedNotice,
    undoLastAction,
    dismissToast,
    addAppointment,
    updateAppointmentStatus,
    sendReminder,
    simulatePatientReply,
    notifyDoctorUnavailable,
    clearDoctorAlert,
    updateSettings,
    addDoctor,
    removeDoctor,
    resetDemoData,
  };
}
