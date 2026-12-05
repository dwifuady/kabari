import type { Appointment, ClinicState, Doctor } from '../types';
import { DEFAULT_REMINDER_TEMPLATE } from '../utils/whatsapp';

export interface ClinicPresetConfig {
  slug: string;
  clinicName: string;
  clinicWhatsapp: string;
  providerLabel: string;
  clientLabel: string;
  doctors: Doctor[];
  sampleNotes: string[];
}

export const CLINIC_PRESETS: Record<string, ClinicPresetConfig> = {
  'al-barokah': {
    slug: 'al-barokah',
    clinicName: 'Klinik Al Barokah Cilangkap',
    clinicWhatsapp: '021-8371-4352',
    providerLabel: 'Dokter',
    clientLabel: 'pasien',
    doctors: [
      {
        id: 'doc-shella',
        name: 'dr. Shella Sukova',
        specialty: 'Poli Umum & Keluarga',
        slots: ['08:30', '09:00', '09:30', '10:00', '11:00', '13:30', '15:00', '16:30'],
      },
      {
        id: 'doc-fauzi',
        name: 'dr. Ahmad Fauzi',
        specialty: 'Poli Umum & Kontrol Rutin',
        slots: ['09:00', '10:00', '11:00', '14:00', '16:00', '17:00'],
      },
    ],
    sampleNotes: [
      'Kontrol tensi & gula darah',
      'Periksa demam anak',
      'Kontrol obat rutin',
      'Konsultasi kesehatan umum',
      'Cek laboratorium ringan',
      'Kontrol ibu hamil',
    ],
  },

  'family-kids': {
    slug: 'family-kids',
    clinicName: 'Family Kids Tumbuh Kembang',
    clinicWhatsapp: '0882-1328-3962',
    providerLabel: 'Terapis',
    clientLabel: 'pasien',
    doctors: [
      {
        id: 'ter-rina',
        name: 'Kak Rina, S.Tr.Kes',
        specialty: 'Terapi Wicara (Speech Therapy)',
        slots: ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'],
      },
      {
        id: 'ter-dita',
        name: 'Kak Dita, A.Md.OT',
        specialty: 'Okupasi & Sensori Integrasi',
        slots: ['09:00', '10:00', '11:00', '13:30', '14:30', '15:30'],
      },
      {
        id: 'ter-fajar',
        name: 'Kak Fajar, S.Psi',
        specialty: 'Terapi Perilaku & Asesmen',
        slots: ['10:00', '11:00', '13:30', '15:00', '16:00'],
      },
    ],
    sampleNotes: [
      'Terapi wicara — Ananda Rafa',
      'Sensori integrasi — Ananda Kiano',
      'Terapi okupasi — Ananda Alesha',
      'Evaluasi perkembangan 3 bulanan',
      'Terapi perilaku — Ananda Arkana',
      'Sesi stimulasi motorik halus',
    ],
  },

  nutripaf: {
    slug: 'nutripaf',
    clinicName: 'Nutripaf Depok',
    clinicWhatsapp: '0813-8989-9809',
    providerLabel: 'Ahli Gizi',
    clientLabel: 'klien',
    doctors: [
      {
        id: 'gz-pafitri',
        name: 'Pafitri, S.K.M., R.D.',
        specialty: 'Registered Dietitian · Gizi Klinis & Anak',
        slots: ['09:00', '10:00', '11:00', '13:30', '14:30', '16:00'],
      },
      {
        id: 'gz-nabila',
        name: 'Nabila Putri, S.Gz',
        specialty: 'Nutrisionis · Program Diet & MPASI',
        slots: ['09:30', '10:30', '13:00', '14:00', '15:30'],
      },
    ],
    sampleNotes: [
      'Konsultasi program penurunan berat badan',
      'Evaluasi gizi & MPASI anak',
      'Kontrol pola makan diabetes',
      'Follow-up meal plan minggu ke-2',
      'Konsultasi gizi ibu hamil',
      'Analisis komposisi tubuh',
    ],
  },

  'rumah-cikal': {
    slug: 'rumah-cikal',
    clinicName: 'Sentra Tumbuh Kembang Rumah Cikal',
    clinicWhatsapp: '0822-9765-4918',
    providerLabel: 'Terapis',
    clientLabel: 'pasien',
    doctors: [
      {
        id: 'ck-alya',
        name: 'Kak Alya, M.Psi',
        specialty: 'Psikolog Anak & Asesmen Kesiapan SD',
        slots: ['09:00', '10:30', '13:00', '14:30', '16:00'],
      },
      {
        id: 'ck-bima',
        name: 'Kak Bima, S.Tr.Kes',
        specialty: 'Terapi Wicara & Sensori Integrasi',
        slots: ['09:00', '10:00', '11:00', '13:30', '14:30', '15:30'],
      },
    ],
    sampleNotes: [
      'Asesmen kesiapan masuk SD — Ananda Kenzie',
      'Terapi wicara — Ananda Ziya',
      'Terapi okupasi — Ananda Malik',
      'Konsultasi orang tua & psikolog',
      'Terapi remedial fokus belajar',
      'Sensori integrasi sesi rutin',
    ],
  },

  'cilangkap-medika': {
    slug: 'cilangkap-medika',
    clinicName: 'Klinik Cilangkap Medika',
    clinicWhatsapp: '0812-3456-7890',
    providerLabel: 'Dokter',
    clientLabel: 'pasien',
    doctors: [
      {
        id: 'cm-hendra',
        name: 'dr. Hendra Wijaya',
        specialty: 'Poli Umum & Keluarga',
        slots: ['08:30', '09:30', '10:30', '11:30', '14:00', '15:30', '17:00'],
      },
      {
        id: 'cm-nisa',
        name: 'drg. Nisa Rahmawati',
        specialty: 'Poli Gigi Umum',
        slots: ['09:00', '10:00', '11:00', '13:30', '15:00', '16:00'],
      },
    ],
    sampleNotes: [
      'Kontrol tekanan darah rutin',
      'Scaling pembersihan karang gigi',
      'Periksa batuk & flu anak',
      'Tambal gigi geraham',
      'Kontrol pasca demam',
      'Cek asam urat & kolesterol',
    ],
  },

  'orange-dental': {
    slug: 'orange-dental',
    clinicName: 'Orange Dental Pekapuran',
    clinicWhatsapp: '0812-3456-7890',
    providerLabel: 'Dokter',
    clientLabel: 'pasien',
    doctors: [
      {
        id: 'od-rina',
        name: 'drg. Rina Wijaya',
        specialty: 'Gigi Umum, Scaling & Bleaching',
        slots: ['10:00', '11:00', '13:00', '14:00', '15:00', '16:30', '18:00'],
      },
      {
        id: 'od-kevin',
        name: 'drg. Kevin Pratama',
        specialty: 'Ortodonti & Kontrol Behel',
        slots: ['11:00', '13:00', '14:00', '15:30', '17:00', '18:30'],
      },
    ],
    sampleNotes: [
      'Kontrol behel bulanan',
      'Scaling & polishing',
      'Tambal estetik gigi depan',
      'Konsultasi bleaching',
      'Cabut gigi bungsu konsultasi',
      'Kontrol retainer',
    ],
  },

  'damessa-tapos': {
    slug: 'damessa-tapos',
    clinicName: 'Damessa Dental Care Tapos',
    clinicWhatsapp: '0812-3456-7890',
    providerLabel: 'Dokter',
    clientLabel: 'pasien',
    doctors: [
      {
        id: 'dm-clara',
        name: 'drg. Clara Santoso',
        specialty: 'Gigi Anak & Keluarga',
        slots: ['09:00', '10:00', '11:00', '13:30', '14:30', '16:00'],
      },
      {
        id: 'dm-reza',
        name: 'drg. Reza Mahendra',
        specialty: 'Konservasi & Estetika Gigi',
        slots: ['10:00', '11:00', '13:00', '14:30', '16:00', '17:30'],
      },
    ],
    sampleNotes: [
      'Cek gigi anak & fluoride',
      'Perawatan saluran akar sesi 2',
      'Scaling rutin keluarga',
      'Tambal komposit estetik',
      'Konsultasi veneer & whitening',
      'Cabut gigi susu',
    ],
  },

  'youheal-physio': {
    slug: 'youheal-physio',
    clinicName: 'YouHeal Physio Tapos',
    clinicWhatsapp: '0812-3456-7890',
    providerLabel: 'Fisioterapis',
    clientLabel: 'pasien',
    doctors: [
      {
        id: 'yh-bagas',
        name: 'Ftr. Bagas Adi, S.Ft',
        specialty: 'Cedera Olahraga, Bahu & Lutut',
        slots: ['09:00', '10:00', '11:00', '13:30', '14:30', '16:00', '17:00'],
      },
      {
        id: 'yh-laila',
        name: 'Ftr. Laila Nur, S.Ft',
        specialty: 'Saraf Kejepit & Rehabilitasi Pasca Stroke',
        slots: ['09:30', '10:30', '13:00', '14:00', '15:30', '16:30'],
      },
    ],
    sampleNotes: [
      'Fisioterapi nyeri pinggang (LBP)',
      'Pemulihan cedera lutut lari',
      'Terapi saraf kejepit sesi 4',
      'Latihan gerak bahu kaku (frozen shoulder)',
      'Rehabilitasi pasca stroke',
      'Evaluasi postur & leher tegang',
    ],
  },

  'fabella-tapos': {
    slug: 'fabella-tapos',
    clinicName: 'Fabella Beauty Clinic Tapos',
    clinicWhatsapp: '0811-4266-6655',
    providerLabel: 'Dokter',
    clientLabel: 'klien',
    doctors: [
      {
        id: 'fb-nadia',
        name: 'dr. Nadia Putri',
        specialty: 'Dokter Estetika & Skin Rejuvenation',
        slots: ['10:00', '11:00', '13:00', '14:00', '15:30', '17:00'],
      },
      {
        id: 'fb-sinta',
        name: 'Sinta Dewi',
        specialty: 'Beautician · Facial & Acne Care',
        slots: ['09:30', '11:00', '13:00', '14:30', '16:00', '17:30'],
      },
    ],
    sampleNotes: [
      'Facial brightening glow',
      'Konsultasi dokter & acne peeling',
      'Laser rejuvenation sesi 2',
      'Skin booster treatment',
      'Follow-up krim malam',
      'Deep cleansing facial',
    ],
  },

  'coco-vet': {
    slug: 'coco-vet',
    clinicName: 'Coco Klinik Hewan Tapos',
    clinicWhatsapp: '0812-3456-7890',
    providerLabel: 'Dokter Hewan',
    clientLabel: 'pasien',
    doctors: [
      {
        id: 'cv-raka',
        name: 'drh. Raka Pratama',
        specialty: 'Poli Hewan, Vaksin & USG',
        slots: ['09:00', '10:00', '11:00', '13:30', '15:00', '16:30'],
      },
      {
        id: 'cv-maya',
        name: 'drh. Maya Sari',
        specialty: 'Sterilisasi & Perawatan Kulit Hewan',
        slots: ['09:30', '10:30', '13:00', '14:30', '16:00'],
      },
    ],
    sampleNotes: [
      'Vaksin tahunan kucing (Mochi)',
      'Cek jamur kulit & obat (Boby)',
      'Kontrol pasca steril (Luna)',
      'Grooming medis & potong kuku (Oreo)',
      'Cek nafsu makan kucing (Milo)',
      'Vaksin booster anjing (Bruno)',
    ],
  },
};

const SAMPLE_CLIENTS = [
  { name: 'Siti Rahma', phone: '0812-8841-2210' },
  { name: 'Budi Santoso', phone: '0813-2201-9941' },
  { name: 'Ayu Lestari', phone: '0857-4102-3388' },
  { name: 'Dimas Pratama', phone: '0811-9045-1200' },
  { name: 'Nadia Kusuma', phone: '0812-7733-4511' },
  { name: 'Fajar Nugroho', phone: '0819-3320-1182' },
  { name: 'Rina Marlina', phone: '0812-5590-8834' },
  { name: 'Kevin Wijaya', phone: '0813-6612-0049' },
  { name: 'Maya Kartika', phone: '0856-9123-4402' },
  { name: 'Hendra Gunawan', phone: '0812-4421-9811' },
  { name: 'Putri Wulandari', phone: '0813-7781-2093' },
  { name: 'Arif Rahman', phone: '0815-9930-1124' },
];

export function buildStateFromPreset(preset: ClinicPresetConfig): ClinicState {
  const clientCap =
    preset.clientLabel.charAt(0).toUpperCase() + preset.clientLabel.slice(1).toLowerCase();
  const appointments: Appointment[] = [];
  let clientIdx = 0;
  let noteIdx = 0;

  const nextClient = () => {
    const c = SAMPLE_CLIENTS[clientIdx % SAMPLE_CLIENTS.length];
    clientIdx += 1;
    return c;
  };
  const nextNote = () => {
    const n = preset.sampleNotes[noteIdx % preset.sampleNotes.length];
    noteIdx += 1;
    return n;
  };

  // Build realistic Today (dayOffset 0) appointments per practitioner
  preset.doctors.forEach((doc, docIndex) => {
    const slots = doc.slots;
    if (docIndex === 0) {
      // Primary practitioner: 4-5 appointments showing all core statuses
      const c1 = nextClient();
      appointments.push({
        id: `${preset.slug}-apt-1`,
        doctorId: doc.id,
        dayOffset: 0,
        time: slots[0] ?? '09:00',
        patientName: c1.name,
        phone: c1.phone,
        note: nextNote(),
        status: 'completed',
        reminderSentAt: 'Kemarin 17.00',
        lastWaSummary: `${clientCap} balas "1" (Hadir)`,
      });

      const c2 = nextClient();
      appointments.push({
        id: `${preset.slug}-apt-2`,
        doctorId: doc.id,
        dayOffset: 0,
        time: slots[1] ?? '10:00',
        patientName: c2.name,
        phone: c2.phone,
        note: nextNote(),
        status: 'confirmed',
        reminderSentAt: 'Kemarin 17.00',
        lastWaSummary: `${clientCap} balas "1" (Hadir)`,
      });

      const c3 = nextClient();
      appointments.push({
        id: `${preset.slug}-apt-3`,
        doctorId: doc.id,
        dayOffset: 0,
        time: slots[2] ?? '11:00',
        patientName: c3.name,
        phone: c3.phone,
        note: nextNote(),
        status: 'waiting',
        reminderSentAt: 'Hari ini 09.00',
        lastWaSummary: 'Pengingat H-2 jam terkirim',
      });

      const c4 = nextClient();
      appointments.push({
        id: `${preset.slug}-apt-4`,
        doctorId: doc.id,
        dayOffset: 0,
        time: slots[4] ?? '13:30',
        patientName: c4.name,
        phone: c4.phone,
        note: nextNote(),
        status: 'confirmed',
        reminderSentAt: 'Kemarin 17.00',
        lastWaSummary: `${clientCap} balas "1" (Hadir)`,
      });

      const c5 = nextClient();
      appointments.push({
        id: `${preset.slug}-apt-5`,
        doctorId: doc.id,
        dayOffset: 0,
        time: slots[5] ?? '15:00',
        patientName: c5.name,
        phone: c5.phone,
        note: nextNote(),
        status: 'waiting',
        reminderSentAt: 'Kemarin 17.00',
        lastWaSummary: `Belum dibalas ${preset.clientLabel.toLowerCase()}`,
      });
    } else {
      const cA = nextClient();
      appointments.push({
        id: `${preset.slug}-apt-${docIndex}-a`,
        doctorId: doc.id,
        dayOffset: 0,
        time: slots[0] ?? '10:00',
        patientName: cA.name,
        phone: cA.phone,
        note: nextNote(),
        status: 'confirmed',
        reminderSentAt: 'Kemarin 17.00',
        lastWaSummary: `${clientCap} balas "1" (Hadir)`,
      });

      const cB = nextClient();
      appointments.push({
        id: `${preset.slug}-apt-${docIndex}-b`,
        doctorId: doc.id,
        dayOffset: 0,
        time: slots[2] ?? '13:00',
        patientName: cB.name,
        phone: cB.phone,
        note: nextNote(),
        status: docIndex === 1 ? 'needs_notice' : 'waiting',
        reminderSentAt: docIndex === 1 ? undefined : 'Kemarin 17.00',
        lastWaSummary:
          docIndex === 1
            ? `${clientCap} minta geser jadwal ke sore`
            : `Belum dibalas ${preset.clientLabel.toLowerCase()}`,
      });
    }

    // Tomorrow (dayOffset 1)
    const cTom = nextClient();
    appointments.push({
      id: `${preset.slug}-apt-tom-${docIndex}`,
      doctorId: doc.id,
      dayOffset: 1,
      time: slots[1] ?? '10:00',
      patientName: cTom.name,
      phone: cTom.phone,
      note: nextNote(),
      status: docIndex === 0 ? 'confirmed' : 'waiting',
      lastWaSummary:
        docIndex === 0 ? `${clientCap} balas "1" (Hadir)` : 'Dijadwalkan kirim WA hari ini 17.00',
    });
  });

  // Day after tomorrow (dayOffset 2)
  const firstDoc = preset.doctors[0];
  if (firstDoc) {
    const cLusa = nextClient();
    appointments.push({
      id: `${preset.slug}-apt-lusa-1`,
      doctorId: firstDoc.id,
      dayOffset: 2,
      time: firstDoc.slots[1] ?? '10:00',
      patientName: cLusa.name,
      phone: cLusa.phone,
      note: nextNote(),
      status: 'waiting',
      lastWaSummary: 'Dijadwalkan kirim WA besok 17.00',
    });
  }

  return {
    settings: {
      clinicName: preset.clinicName,
      clinicWhatsapp: preset.clinicWhatsapp,
      providerLabel: preset.providerLabel,
      clientLabel: preset.clientLabel,
      reminders: {
        hMinusOneEnabled: true,
        hMinusOneTime: '17:00',
        hMinusTwoHoursEnabled: true,
        reminderTemplate: DEFAULT_REMINDER_TEMPLATE,
      },
    },
    doctors: preset.doctors,
    appointments,
    doctorAlerts: [],
  };
}
