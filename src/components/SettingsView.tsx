import { useState, type FormEvent } from 'react';
import { Check, Copy, Plus, RotateCcw, Trash2 } from 'lucide-react';
import type { ClinicSettings, Doctor } from '../types';
import { buildReminderMessage, DEFAULT_REMINDER_TEMPLATE } from '../utils/whatsapp';

interface SettingsViewProps {
  settings: ClinicSettings;
  doctors: Doctor[];
  savedNotice: boolean;
  onUpdateSettings: (patch: Partial<ClinicSettings>) => void;
  onAddDoctor: (name: string, specialty: string) => void;
  onRemoveDoctor: (doctorId: string) => void;
  onResetDemo: () => void;
}

const ROLE_PRESETS = ['Dokter', 'Terapis', 'Ahli Gizi', 'Fisioterapis', 'Dokter Hewan', 'Praktisi'];

export function SettingsView({
  settings,
  doctors,
  savedNotice,
  onUpdateSettings,
  onAddDoctor,
  onRemoveDoctor,
  onResetDemo,
}: SettingsViewProps) {
  const [newDocName, setNewDocName] = useState('');
  const [newDocSpec, setNewDocSpec] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const previewSample = buildReminderMessage({
    template: settings.reminders.reminderTemplate,
    patientName: 'Budi Santoso',
    doctorName: doctors[0]?.name ?? 'drg. Rina Wijaya',
    clinicName: settings.clinicName || 'Klinik Anda',
    dayOffset: 1,
    time: '10:00',
  });

  const handleCopyCustomDemoLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('klinik', settings.clinicName.trim() || 'Klinik Gigi Senyum Sehat');
    url.searchParams.set('role', settings.providerLabel.trim() || 'Dokter');
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Fallback ignored if clipboard is blocked.
    }
  };

  const handleAddDoctorSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!newDocName.trim()) return;
    onAddDoctor(newDocName, newDocSpec);
    setNewDocName('');
    setNewDocSpec('');
  };

  const providerLower = settings.providerLabel.toLowerCase();
  const clientLower = settings.clientLabel.toLowerCase();

  return (
    <div className="animate-fade-in space-y-5 pb-28 sm:space-y-6 sm:pb-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-semibold tracking-tight text-[#1D1D1F] sm:text-[28px]">
            Pengaturan
          </h1>
          <p className="mt-1 text-[13px] text-[#6E6E73] sm:text-sm">
            Perubahan langsung tersimpan otomatis tanpa perlu tombol simpan.
          </p>
        </div>

        <span
          aria-live="polite"
          className={`inline-flex shrink-0 items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-medium text-[#166534] transition-opacity duration-200 ${
            savedNotice ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Check className="h-3.5 w-3.5" />
          Tersimpan
        </span>
      </div>

      {/* 1. Identitas Layanan */}
      <section className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-5">
        <h2 className="text-[15px] font-semibold text-[#1D1D1F]">Identitas Klinik / Praktik</h2>
        <p className="mt-0.5 text-xs text-[#6E6E73]">
          Nama dan sebutan praktisi otomatis menyesuaikan seluruh tombol dan pesan WhatsApp.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="clinic-name"
              className="mb-1.5 block text-xs font-medium text-[#6E6E73]"
            >
              Nama klinik / tempat praktik
            </label>
            <input
              id="clinic-name"
              type="text"
              value={settings.clinicName}
              onChange={(e) => onUpdateSettings({ clinicName: e.target.value })}
              className="w-full rounded-xl border border-black/[0.1] bg-[#FAFAFC] px-3.5 py-2.5 text-base text-[#1D1D1F] outline-none transition focus:border-[#0A7EA4] focus:bg-white sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="clinic-wa"
              className="mb-1.5 block text-xs font-medium text-[#6E6E73]"
            >
              Nomor WhatsApp admin
            </label>
            <input
              id="clinic-wa"
              type="tel"
              inputMode="tel"
              value={settings.clinicWhatsapp}
              onChange={(e) => onUpdateSettings({ clinicWhatsapp: e.target.value })}
              className="w-full rounded-xl border border-black/[0.1] bg-[#FAFAFC] px-3.5 py-2.5 text-base tabular-nums text-[#1D1D1F] outline-none transition focus:border-[#0A7EA4] focus:bg-white sm:text-sm"
            />
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <span className="block text-xs font-medium text-[#6E6E73]">Sebutan praktisi</span>
          <div className="flex flex-wrap gap-1.5">
            {ROLE_PRESETS.map((role) => {
              const active = settings.providerLabel === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => onUpdateSettings({ providerLabel: role })}
                  className={`min-h-[36px] rounded-xl border px-3 py-1 text-xs font-medium transition sm:min-h-0 ${
                    active
                      ? 'border-[#0A7EA4] bg-[#0A7EA4] text-white'
                      : 'border-black/[0.08] bg-[#FAFAFC] text-[#1D1D1F] hover:bg-[#F2F2F7]'
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2.5 rounded-xl bg-[#F5F5F7] px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs text-[#6E6E73]">
            Mau tunjukkan demo dengan nama tempat ini? Salin link khususnya.
          </span>
          <button
            type="button"
            onClick={handleCopyCustomDemoLink}
            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-[#1D1D1F] shadow-xs transition hover:bg-[#FAFAFC] sm:min-h-0"
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                <span>Link tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#0A7EA4]" />
                <span>Salin link demo</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* 2. Pengingat WhatsApp Otomatis */}
      <section className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-5">
        <h2 className="text-[15px] font-semibold text-[#1D1D1F]">Pengingat WhatsApp Otomatis</h2>
        <p className="mt-0.5 text-xs text-[#6E6E73]">
          Berlaku otomatis untuk setiap janji baru agar {clientLower} tidak lupa datang.
        </p>

        <div className="mt-4 divide-y divide-black/[0.05]">
          <div className="flex items-center justify-between gap-4 py-3">
            <div>
              <div className="text-sm font-medium text-[#1D1D1F]">Pengingat H-1 (sehari sebelum)</div>
              <p className="text-xs text-[#6E6E73]">
                Memberi waktu {clientLower} konfirmasi atau ubah jadwal lebih awal.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              {settings.reminders.hMinusOneEnabled && (
                <select
                  aria-label="Jam kirim pengingat H-1"
                  value={settings.reminders.hMinusOneTime}
                  onChange={(e) =>
                    onUpdateSettings({
                      reminders: {
                        ...settings.reminders,
                        hMinusOneTime: e.target.value,
                      },
                    })
                  }
                  className="min-h-[36px] rounded-lg border border-black/[0.1] bg-[#FAFAFC] px-2.5 py-1 text-xs font-medium text-[#1D1D1F]"
                >
                  <option value="16:00">16:00</option>
                  <option value="17:00">17:00</option>
                  <option value="18:00">18:00</option>
                  <option value="19:00">19:00</option>
                </select>
              )}
              <button
                type="button"
                role="switch"
                aria-checked={settings.reminders.hMinusOneEnabled}
                onClick={() =>
                  onUpdateSettings({
                    reminders: {
                      ...settings.reminders,
                      hMinusOneEnabled: !settings.reminders.hMinusOneEnabled,
                    },
                  })
                }
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                  settings.reminders.hMinusOneEnabled ? 'bg-[#16A34A]' : 'bg-[#D1D1D6]'
                }`}
              >
                <span
                  className={`block h-6 w-6 rounded-full bg-white shadow-xs transition-transform ${
                    settings.reminders.hMinusOneEnabled ? 'translate-x-5.5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 py-3">
            <div>
              <div className="text-sm font-medium text-[#1D1D1F]">Pengingat H-2 jam</div>
              <p className="text-xs text-[#6E6E73]">
                Pengingat singkat dua jam sebelum jadwal dimulai.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.reminders.hMinusTwoHoursEnabled}
              onClick={() =>
                onUpdateSettings({
                  reminders: {
                    ...settings.reminders,
                    hMinusTwoHoursEnabled: !settings.reminders.hMinusTwoHoursEnabled,
                  },
                })
              }
              className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                settings.reminders.hMinusTwoHoursEnabled ? 'bg-[#16A34A]' : 'bg-[#D1D1D6]'
              }`}
            >
              <span
                className={`block h-6 w-6 rounded-full bg-white shadow-xs transition-transform ${
                  settings.reminders.hMinusTwoHoursEnabled ? 'translate-x-5.5' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-2 border-t border-black/[0.05] pt-4">
          <div className="flex items-center justify-between">
            <label htmlFor="wa-template" className="text-xs font-medium text-[#6E6E73]">
              Bahasa pesan pengingat
            </label>
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({
                  reminders: {
                    ...settings.reminders,
                    reminderTemplate: DEFAULT_REMINDER_TEMPLATE,
                  },
                })
              }
              className="text-xs font-medium text-[#0A7EA4] hover:underline"
            >
              Kembalikan standar
            </button>
          </div>

          <textarea
            id="wa-template"
            rows={4}
            value={settings.reminders.reminderTemplate}
            onChange={(e) =>
              onUpdateSettings({
                reminders: {
                  ...settings.reminders,
                  reminderTemplate: e.target.value,
                },
              })
            }
            className="w-full rounded-xl border border-black/[0.1] bg-[#FAFAFC] p-3 text-base leading-relaxed text-[#1D1D1F] outline-none transition focus:border-[#0A7EA4] focus:bg-white sm:text-xs"
          />

          <p className="text-[11px] text-[#6E6E73]">
            Otomatis terisi: <code>{'{nama}'}</code>, <code>{'{klinik}'}</code>,{' '}
            <code>{'{praktisi}'}</code>, <code>{'{hari}'}</code>, <code>{'{jam}'}</code>
          </p>

          <div className="rounded-2xl bg-[#EFEAE2] p-3">
            <div className="whitespace-pre-line rounded-2xl rounded-tr-sm bg-[#DCF8C6] p-3 text-xs leading-relaxed text-[#111B21]">
              {previewSample}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Daftar Praktisi */}
      <section className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-5">
        <h2 className="text-[15px] font-semibold text-[#1D1D1F]">
          Daftar {settings.providerLabel}
        </h2>
        <p className="mt-0.5 text-xs text-[#6E6E73]">
          Jadwal harian dikelompokkan berdasarkan daftar {providerLower} di bawah ini.
        </p>

        <ul className="mt-4 divide-y divide-black/[0.05]">
          {doctors.map((doctor) => (
            <li key={doctor.id} className="flex items-center justify-between gap-3 py-2.5">
              <div>
                <div className="text-sm font-medium text-[#1D1D1F]">{doctor.name}</div>
                <div className="text-xs text-[#6E6E73]">{doctor.specialty}</div>
              </div>
              {doctors.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemoveDoctor(doctor.id)}
                  aria-label={`Hapus ${doctor.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8E8E93] transition hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </li>
          ))}
        </ul>

        <form
          onSubmit={handleAddDoctorSubmit}
          className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]"
        >
          <input
            type="text"
            placeholder={`Nama ${providerLower}`}
            value={newDocName}
            onChange={(e) => setNewDocName(e.target.value)}
            className="rounded-xl border border-black/[0.1] bg-[#FAFAFC] px-3 py-2.5 text-base text-[#1D1D1F] outline-none focus:border-[#0A7EA4] focus:bg-white sm:py-2 sm:text-xs"
          />
          <input
            type="text"
            placeholder="Bidang / layanan (opsional)"
            value={newDocSpec}
            onChange={(e) => setNewDocSpec(e.target.value)}
            className="rounded-xl border border-black/[0.1] bg-[#FAFAFC] px-3 py-2.5 text-base text-[#1D1D1F] outline-none focus:border-[#0A7EA4] focus:bg-white sm:py-2 sm:text-xs"
          />
          <button
            type="submit"
            disabled={!newDocName.trim()}
            className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl bg-[#1D1D1F] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-black disabled:opacity-40 sm:min-h-0"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Tambah</span>
          </button>
        </form>
      </section>

      {/* 4. Reset Demo Data */}
      <section className="rounded-2xl border border-black/[0.06] bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[#1D1D1F]">Reset Data Demo</h2>
            <p className="text-xs text-[#6E6E73]">
              Kembalikan contoh jadwal {clientLower} ke kondisi awal untuk sesi demo berikutnya.
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#DC2626]/25 bg-[#FEF2F2] px-3.5 py-2 text-xs font-semibold text-[#DC2626] transition hover:bg-[#FEE2E2] sm:min-h-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Demo</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-medium text-[#6E6E73] hover:bg-[#F2F2F7]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetDemo();
                  setConfirmReset(false);
                }}
                className="min-h-[38px] rounded-xl bg-[#DC2626] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#B91C1C]"
              >
                Ya, Reset Sekarang
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
