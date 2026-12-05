import { useCallback, useEffect, useState } from 'react';
import { buildStateFromPreset, CLINIC_PRESETS } from '../data/presets';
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

const BASE_STORAGE_KEY = 'kabari_clinic_demo_v1';
const LEGACY_STORAGE_KEY = 'temu_clinic_demo_v1';

export interface UndoToastState {
  id: number;
  message: string;
  previousState?: ClinicState;
}

interface UrlDemoParams {
  demoSlug?: string;
  clinicOverride?: string;
  roleOverride?: string;
  clientOverride?: string;
  practitionersOverride?: string[];
}

function readUrlDemoParams(): UrlDemoParams {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const demoSlug = params.get('demo')?.trim().toLowerCase() || undefined;
  const clinicOverride = params.get('klinik')?.trim() || undefined;
  const roleOverride = params.get('role')?.trim() || undefined;
  const clientOverride = params.get('klien')?.trim() || undefined;
  const rawPraktisi = params.get('praktisi')?.trim() || params.get('dokter')?.trim();
  const practitionersOverride = rawPraktisi
    ? rawPraktisi
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : undefined;

  return {
    demoSlug,
    clinicOverride,
    roleOverride,
    clientOverride,
    practitionersOverride,
  };
}

function getStorageKey(demoSlug?: string): string {
  return demoSlug ? `kabari_clinic_demo_${demoSlug}_v1` : BASE_STORAGE_KEY;
}

function buildFreshBaseState(params: UrlDemoParams): ClinicState {
  const preset = params.demoSlug ? CLINIC_PRESETS[params.demoSlug] : undefined;
  let base = preset ? buildStateFromPreset(preset) : createSeedState(params.clinicOverride);

  if (params.clinicOverride) {
    base = {
      ...base,
      settings: { ...base.settings, clinicName: params.clinicOverride },
    };
  }
  if (params.roleOverride) {
    base = {
      ...base,
      settings: { ...base.settings, providerLabel: params.roleOverride },
    };
  }
  if (params.clientOverride) {
    base = {
      ...base,
      settings: { ...base.settings, clientLabel: params.clientOverride },
    };
  }
  if (params.practitionersOverride && params.practitionersOverride.length > 0) {
    const names = params.practitionersOverride;
    base = {
      ...base,
      doctors: base.doctors.map((doc, idx) =>
        names[idx] ? { ...doc, name: names[idx] } : doc,
      ),
    };
  }

  return base;
}

function normalizeLoadedState(parsed: ClinicState): ClinicState {
  return {
    ...parsed,
    settings: {
      ...parsed.settings,
      providerLabel: parsed.settings.providerLabel || 'Dokter',
      clientLabel: parsed.settings.clientLabel || 'pasien',
    },
    doctorAlerts: Array.isArray(parsed.doctorAlerts) ? parsed.doctorAlerts : [],
  };
}

function loadInitialState(params: UrlDemoParams): ClinicState {
  const storageKey = getStorageKey(params.demoSlug);
  try {
    const raw =
      window.localStorage.getItem(storageKey) ??
      (!params.demoSlug ? window.localStorage.getItem(LEGACY_STORAGE_KEY) : null);

    if (raw) {
      const parsed = JSON.parse(raw) as ClinicState;
      if (
        parsed &&
        parsed.settings &&
        Array.isArray(parsed.doctors) &&
        Array.isArray(parsed.appointments)
      ) {
        let normalized = normalizeLoadedState(parsed);
        if (params.clinicOverride) {
          normalized = {
            ...normalized,
            settings: { ...normalized.settings, clinicName: params.clinicOverride },
          };
        }
        if (params.roleOverride) {
          normalized = {
            ...normalized,
            settings: { ...normalized.settings, providerLabel: params.roleOverride },
          };
        }
        if (params.clientOverride) {
          normalized = {
            ...normalized,
            settings: { ...normalized.settings, clientLabel: params.clientOverride },
          };
        }
        return normalized;
      }
    }
  } catch {
    // Fallback to fresh preset/seed state.
  }
  return buildFreshBaseState(params);
}

export function useClinicStore() {
  const [urlParams] = useState<UrlDemoParams>(() => readUrlDemoParams());
  const storageKey = getStorageKey(urlParams.demoSlug);

  const [state, setState] = useState<ClinicState>(() => loadInitialState(urlParams));
  const [toast, setToast] = useState<UndoToastState | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    document.title = `Kabari — ${state.settings.clinicName}`;
  }, [state.settings.clinicName]);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in private browsing mode.
    }
  }, [state, storageKey]);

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
        const clientLower = prev.settings.clientLabel.toLowerCase();
        const nextState = applyDoctorUnavailableBatch(prev, {
          doctorId,
          dayOffset,
          appointmentIds,
          reason,
          offer,
        });
        showToast(
          `${appointmentIds.length} ${clientLower} ${doctor?.name ?? prev.settings.providerLabel.toLowerCase()} sudah dikabari via WA`,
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
        showToast(
          `Status jadwal ${prev.settings.providerLabel.toLowerCase()} dikembalikan normal`,
          prev,
        );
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
      setState((prev) => {
        const newDoctor: Doctor = {
          id: `doc-${Date.now()}`,
          name: trimmedName,
          specialty: specialty.trim() || prev.settings.providerLabel,
          slots: ['09:00', '10:00', '11:00', '13:30', '14:30', '15:30', '16:30'],
        };
        return {
          ...prev,
          doctors: [...prev.doctors, newDoctor],
        };
      });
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
          showToast(
            `${target.name} dihapus dari daftar ${prev.settings.providerLabel.toLowerCase()}`,
            prev,
          );
        }
        return nextState;
      });
    },
    [showToast],
  );

  const resetDemoData = useCallback(() => {
    setState((prev) => {
      const fresh = buildFreshBaseState(urlParams);
      showToast('Data demo dikembalikan seperti awal', prev);
      return fresh;
    });
  }, [showToast, urlParams]);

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
