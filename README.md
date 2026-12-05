# Kabari — Asisten Jadwal & WhatsApp Klinik

Demo aplikasi web simpel untuk admin & pemilik klinik mengatur jadwal pasien, mengirim pengingat WhatsApp otomatis, dan mengabari seluruh pasien dalam 1 klik saat dokter mendadak berhalangan.

Dirancang dengan prinsip **beban keputusan rendah (*low decision load*)**:
- **1 Layar Utama = Jadwal Hari Ini** — langsung lihat pasien per dokter, status konfirmasi, dan siapa yang perlu dipantau tanpa menu berlapis.
- **Tambah Janji dalam 10 Detik** — cukup 3 input wajib (Nama, No. WA, Dokter & Jam kosong); pengingat WA H-1 & H-2 jam otomatis aktif.
- **Tombol "Dokter Berhalangan"** — tepat di kartu dokter. Pilih alasan, cek preview pesan WA, dan kabari seluruh pasien terdampak sekaligus agar tidak ada pasien yang telanjur datang tanpa kabar.
- **Simulasi Balasan WA + Link WhatsApp Asli (`wa.me`)** — bisa langsung dipakai untuk demo 45 detik maupun uji coba kirim pesan sungguhan.
- **Kustomisasi Nama Klinik via URL** — buka `?klinik=Klinik+Gigi+Permata` untuk menampilkan nama klinik prospek secara instan.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Pengujian & Build

```bash
npm test
npm run build
```
