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
    caption: "Malam tahun baru pertama kita",
    dateLabel: "31 Desember 2025",
    imageSrc: "/media/jan-2.jpg",
    story:
      "Kamu inget ga? Malam itu kita have fun bareng keluargaku, grilling some chickens and sausages, aku jemput kamu malem-malem, dan aku mengantarmu pulang ke rumahmu sambil menikmati udara malam bersama. Semoga kita bisa mengulang momen ini di tahun-tahun berikutnya.",
    tiltDeg: -2.2,
    botanicalVariant: "wildflower",
  },
  {
    id: "mem-02",
    slotLabel: "Slot Foto 02",
    caption: "Kamu, Aku, dan Jogja",
    dateLabel: "4 Januari 2026",
    imageSrc: "/media/jan-3.jpg",
    story:
      "Pertama kali kita jalan-jalan bareng ke Jogja, seru banget bisa ke pantai bareng, walaupun ada moment yang bikin kita boncos ya, hahaha.",
    tiltDeg: 1.8,
    botanicalVariant: "fern",
  },
  {
    id: "mem-03",
    slotLabel: "Slot Foto 03",
    caption: "Senyum favoritku",
    dateLabel: "5 April 2026",
    imageSrc: "/media/april-2.jpg",
    story:
      "Senyum manismu ini selalu bikin aku senyum juga. Semoga senyum ini selalu ada di wajahmu, dan aku akan selalu ada untuk menjaga senyum itu tetap ada. Look at that smile yoo, the most precious smile in the worldddddddddd",
    tiltDeg: -1.2,
    botanicalVariant: "olive",
  },
  {
    id: "mem-04",
    slotLabel: "Slot Foto 04",
    caption: "Aku, Kamu, dan Beat",
    dateLabel: "14 Juni 2026",
    imageSrc: "/media/jun-1.jpg",
    story:
      "Apa yaa? gatau ah tapi suka banget sama foto ini hahaha. Tapi kemana mana pasti ada beat di antara kita 😂",
    tiltDeg: 2.4,
    botanicalVariant: "clover",
  },
  {
    id: "mem-05",
    slotLabel: "Slot Foto 05",
    caption: "Pelari Hamdal Kita",
    dateLabel: "5 Juli 2026",
    imageSrc: "/media/jul-1.jpg",
    story:
      "Pelari hamdal kita asal Lendoh, finisher race 3k, pelari yang digadang gadang akan menggantikan Usain Bolt, hehe. Keren kamu sayang, aku bangga sama kamuu.",
    tiltDeg: -1.9,
    botanicalVariant: "lavender",
  },
  {
    id: "mem-06",
    slotLabel: "Slot Foto 06",
    caption: "Untuk 11 Desember",
    dateLabel: "11 Desember 2026",
    story:
      "Yang satu ini aku sisain buat foto pilihan kamu, kita foto nanti yaa!",
    tiltDeg: 1.4,
    botanicalVariant: "eucalyptus",
  },
];
