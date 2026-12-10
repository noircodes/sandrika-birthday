# Buku Kenangan & Linimasa Botani untuk Rara (11 Desember)

Hadiah ulang tahun interaktif berbasis mobile yang dibangun dengan Vite, React, dan TypeScript.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Di Windows PowerShell jika eksekusi `npm.ps1` diblokir, jalankan `npm.cmd install` dan `npm.cmd run dev`.

## Memasang Lagu Asli Billie Eilish - WILDFLOWER

1. Siapkan file audio **Billie Eilish - WILDFLOWER** (`.mp3`, `.m4a`, `.ogg`, atau `.wav`).
2. Taruh di folder `src/assets/audio/` dengan nama `wildflower.mp3`.
3. Aplikasi akan otomatis mendeteksi dan memutar file tersebut secara berulang (loop) begitu amplop dibuka. Jika folder tersebut masih kosong, aplikasi memutar pratinjau nada arpeggio lembut sebagai pengganti sementara.

## Kustomisasi Lainnya

1. **Pertanyaan Pembuka & Surat** (`src/data/letter.ts`):
   - Sesuaikan `UNLOCK_CONFIG` (menerima `wildflower`), `STORY_SLIDES`, dan `BIRTHDAY_LETTER` (ganti `[Nama Kamu]`).
2. **Linimasa Slide Desember hingga Sekarang (Teks + Banyak Foto/Video per Momen)** (`src/data/timeline.ts`):
   - Taruh file foto (`.jpg`, `.png`) atau video (`.mp4`) di dalam `public/media/`.
   - Di setiap item pada `RELATIONSHIP_TIMELINE`, isi array `media` dengan satu atau beberapa foto/video (bisa di-next lewat carousel foto di dalam kartu linimasa):
     ```ts
     media: [
       { type: "photo", src: "/media/desember-1.jpg", slotLabel: "Foto 01a" },
       { type: "video", src: "/media/klip.mp4", posterSrc: "/media/cover.jpg", slotLabel: "Video 01b" },
     ],
     ```
3. **Foto Polaroid** (`src/data/memories.ts`):
   - Taruh foto di `public/photos/` dan isi `imageSrc` pada setiap item di `POLAROID_MEMORIES`.
