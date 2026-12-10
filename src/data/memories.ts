export interface PolaroidMemory {
  id: string;
  slotLabel: string;
  /** Path di dalam public/photos/, mis. "/photos/memory-01.jpg". Ganti dengan fotomu nanti. */
  imageSrc?: string;
  caption: string;
  dateLabel: string;
  story: string;
  tiltDeg: number;
  botanicalVariant: "wildflower" | "fern" | "olive" | "clover" | "lavender" | "eucalyptus";
}

export const POLAROID_MEMORIES: PolaroidMemory[] = [
  {
    id: "mem-01",
    slotLabel: "Slot Foto 01",
    caption: "Lagu pertama yang kita bahas",
    dateLabel: "[Isi tanggal]",
    story:
      "Ganti placeholder ini dengan tangkapan layar obrolan pertama kita atau foto favorit di awal kenal. Taruh file di public/photos/ dan atur imageSrc di src/data/memories.ts.",
    tiltDeg: -2.2,
    botanicalVariant: "wildflower",
  },
  {
    id: "mem-02",
    slotLabel: "Slot Foto 02",
    caption: "Kopi & playlist sore",
    dateLabel: "[Isi tanggal]",
    story:
      "Tempat untuk foto candid saat ngopi atau jalan sore berdua. Masukkan fotomu ke public/photos/ lalu tautkan di sini.",
    tiltDeg: 1.8,
    botanicalVariant: "fern",
  },
  {
    id: "mem-03",
    slotLabel: "Slot Foto 03",
    caption: "Senyum favoritku",
    dateLabel: "[Isi tanggal]",
    story:
      "Disiapkan untuk foto potret Rara favoritmu. Ketuk Polaroid mana saja untuk membaliknya dan membaca cerita lengkap di baliknya.",
    tiltDeg: -1.2,
    botanicalVariant: "olive",
  },
  {
    id: "mem-04",
    slotLabel: "Slot Foto 04",
    caption: "Soundtrack perjalanan malam",
    dateLabel: "[Isi tanggal]",
    story:
      "Disiapkan untuk foto senja, konser, atau perjalanan malam ditemani Arctic Monkeys, Hindia, atau .Feast.",
    tiltDeg: 2.4,
    botanicalVariant: "clover",
  },
  {
    id: "mem-05",
    slotLabel: "Slot Foto 05",
    caption: "Momen sederhana setiap hari",
    dateLabel: "[Isi tanggal]",
    story:
      "Hari biasa yang berubah menjadi salah satu kenangan favoritku. Ganti bingkai ini kapan saja saat kamu memilih fotonya.",
    tiltDeg: -1.9,
    botanicalVariant: "lavender",
  },
  {
    id: "mem-06",
    slotLabel: "Slot Foto 06",
    caption: "Untuk 11 Desember",
    dateLabel: "11 Des",
    story:
      "Satu bingkai terakhir yang siap diisi foto ulang tahun kita di 11 Desember ini.",
    tiltDeg: 1.4,
    botanicalVariant: "eucalyptus",
  },
];
