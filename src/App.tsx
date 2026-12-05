import { useMemo, useState } from 'react';
import { AddAppointmentSheet } from './components/AddAppointmentSheet';
import { DaySwitcher, type ScheduleFilter } from './components/DaySwitcher';
import { DoctorScheduleCard } from './components/DoctorScheduleCard';
import { DoctorUnavailableSheet } from './components/DoctorUnavailableSheet';
import { MobileBottomBar } from './components/MobileBottomBar';
import { SettingsView } from './components/SettingsView';
import { TopBar, type AppTab } from './components/TopBar';
import { UndoToast } from './components/UndoToast';
import { WaPreviewSheet } from './components/WaPreviewSheet';
import { getDaySummary } from './store/clinicLogic';
import { useClinicStore } from './store/useClinicStore';
import type { Appointment, DayOffset, Doctor } from './types';

export function App() {
  const {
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
  } = useClinicStore();

  const [activeTab, setActiveTab] = useState<AppTab>('schedule');
  const [selectedDay, setSelectedDay] = useState<DayOffset>(0);
  const [filter, setFilter] = useState<ScheduleFilter>('all');

  const [addSheetOpen, setAddSheetOpen] = useState(false);
  const [addSheetDoctorId, setAddSheetDoctorId] = useState<string | undefined>(undefined);
  const [waAppointment, setWaAppointment] = useState<Appointment | null>(null);
  const [unavailableDoctor, setUnavailableDoctor] = useState<Doctor | null>(null);

  const summary = useMemo(
    () => getDaySummary(state.appointments, selectedDay),
    [state.appointments, selectedDay],
  );

  const waDoctor = useMemo(() => {
    if (!waAppointment) return null;
    return state.doctors.find((d) => d.id === waAppointment.doctorId) ?? null;
  }, [waAppointment, state.doctors]);

  const handleOpenAdd = (doctorId?: string) => {
    setAddSheetDoctorId(doctorId);
    setAddSheetOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <TopBar
        clinicName={state.settings.clinicName}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onAddAppointment={() => handleOpenAdd()}
      />

      <main className="mx-auto max-w-4xl px-4 py-5 sm:px-6 sm:py-8">
        {activeTab === 'schedule' ? (
          <div className="animate-fade-in space-y-5 pb-28 sm:space-y-6 sm:pb-16">
            <DaySwitcher
              selectedDay={selectedDay}
              onSelectDay={(day) => {
                setSelectedDay(day);
                setFilter('all');
              }}
              summary={summary}
              filter={filter}
              onChangeFilter={setFilter}
              reminders={state.settings.reminders}
              clientLabel={state.settings.clientLabel}
              onOpenSettings={() => setActiveTab('settings')}
            />

            <div className="space-y-4">
              {state.doctors.map((doctor) => {
                const dayAppointments = state.appointments.filter((apt) => {
                  if (apt.doctorId !== doctor.id || apt.dayOffset !== selectedDay) return false;
                  if (filter === 'attention') {
                    return (
                      apt.status === 'waiting' ||
                      apt.status === 'needs_notice' ||
                      apt.status === 'reschedule_sent'
                    );
                  }
                  return true;
                });

                if (filter === 'attention' && dayAppointments.length === 0) {
                  return null;
                }

                const alert = state.doctorAlerts.find(
                  (a) => a.doctorId === doctor.id && a.dayOffset === selectedDay,
                );

                return (
                  <DoctorScheduleCard
                    key={doctor.id}
                    doctor={doctor}
                    appointments={dayAppointments}
                    alert={alert}
                    providerLabel={state.settings.providerLabel}
                    clientLabel={state.settings.clientLabel}
                    onOpenWa={setWaAppointment}
                    onQuickStatus={updateAppointmentStatus}
                    onSimulateConfirm={(id) => simulatePatientReply(id, '1')}
                    onOpenDoctorUnavailable={setUnavailableDoctor}
                    onClearDoctorAlert={(docId) => clearDoctorAlert(docId, selectedDay)}
                    onQuickAddForDoctor={(docId) => handleOpenAdd(docId)}
                  />
                );
              })}
            </div>
          </div>
        ) : (
          <SettingsView
            settings={state.settings}
            doctors={state.doctors}
            savedNotice={savedNotice}
            onUpdateSettings={updateSettings}
            onAddDoctor={addDoctor}
            onRemoveDoctor={removeDoctor}
            onResetDemo={resetDemoData}
          />
        )}
      </main>

      <MobileBottomBar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onAddAppointment={() => handleOpenAdd()}
      />

      <AddAppointmentSheet
        open={addSheetOpen}
        doctors={state.doctors}
        appointments={state.appointments}
        defaultDay={selectedDay}
        defaultDoctorId={addSheetDoctorId}
        reminders={state.settings.reminders}
        providerLabel={state.settings.providerLabel}
        clientLabel={state.settings.clientLabel}
        onClose={() => setAddSheetOpen(false)}
        onSubmit={addAppointment}
      />

      <WaPreviewSheet
        appointment={waAppointment}
        doctor={waDoctor}
        settings={state.settings}
        onClose={() => setWaAppointment(null)}
        onSendSimulated={sendReminder}
        onSimulateReply={simulatePatientReply}
        onCancelAppointment={(id) => updateAppointmentStatus(id, 'cancelled')}
      />

      <DoctorUnavailableSheet
        doctor={unavailableDoctor}
        allDoctors={state.doctors}
        dayOffset={selectedDay}
        appointments={state.appointments}
        settings={state.settings}
        onClose={() => setUnavailableDoctor(null)}
        onConfirmSend={notifyDoctorUnavailable}
      />

      <UndoToast toast={toast} onUndo={undoLastAction} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
