export type TimelineMediaType = "photo" | "video";

export interface TimelineMilestone {
  id: string;
  step: string;
  /** Label singkat pada penggaris lini masa Desember -> Kini (mis. "Des", "Mei", "Kini"). */
  monthChip: string;
  dateLabel: string;
  title: string;
  story: string;
  mediaType: TimelineMediaType;
  /** Path opsional di public/media/ (mis. "/media/desember.jpg" atau "/media/klip.mp4"). */
  mediaSrc?: string;
  /** Path gambar poster opsional untuk slide video. */
  posterSrc?: string;
  mediaSlotLabel: string;
  botanicalVariant: "wildflower" | "fern" | "olive" | "clover" | "lavender" | "eucalyptus";
  /** ID lagu opsional ("wildflower") yang terhubung ke momen ini. */
  trackId?: "wildflower";
}

export const RELATIONSHIP_TIMELINE: TimelineMilestone[] = [
  {
    id: "tl-01",
    step: "01",
    monthChip: "Des",
    dateLabel: "Desember (Awal mula)",
    title: "Obrolan pertama tentang WILDFLOWER",
    story:
      "Semuanya berawal dari membahas musik dan lagu WILDFLOWER milik Billie Eilish. Kamu bisa menaruh tangkapan layar obrolan pertama atau foto awal Desember di sini.",
    mediaType: "photo",
    mediaSlotLabel: "Foto atau Video 01 (Desember)",
    botanicalVariant: "wildflower",
    trackId: "wildflower",
  },
  {
    id: "tl-02",
    step: "02",
    monthChip: "Feb",
    dateLabel: "[Februari • Ubah tanggal]",
    title: "[Hari-hari awal & jalan pertama]",
    story:
      "Placeholder untuk ceritamu di awal tahun. Taruh foto atau klip video singkat di public/media/ lalu hubungkan di src/data/timeline.ts.",
    mediaType: "video",
    mediaSlotLabel: "Video atau Foto 02 (Awal tahun)",
    botanicalVariant: "fern",
  },
  {
    id: "tl-03",
    step: "03",
    monthChip: "Mei",
    dateLabel: "[Mei • Ubah tanggal]",
    title: "Lagu larut malam & Secret Door",
    story:
      "Saling berbagi lagu seperti Secret Door dari Arctic Monkeys, SZA, .Feast, dan Hindia menjadi kebiasaan favorit kita saat malam mulai tenang.",
    mediaType: "photo",
    mediaSlotLabel: "Foto atau Video 03 (Pertengahan tahun)",
    botanicalVariant: "olive",
  },
  {
    id: "tl-04",
    step: "04",
    monthChip: "Agu",
    dateLabel: "[Agustus • Ubah tanggal]",
    title: "[Satu hari yang masih kuingat]",
    story:
      "Placeholder untuk foto perjalanan, video konser, kencan kopi, atau candaan favorit dari pertengahan tahun.",
    mediaType: "video",
    mediaSlotLabel: "Video atau Foto 04 (Momen spesial)",
    botanicalVariant: "clover",
  },
  {
    id: "tl-05",
    step: "05",
    monthChip: "Okt",
    dateLabel: "[Oktober • Ubah tanggal]",
    title: "[Momen kecil sehari-hari]",
    story:
      "Placeholder untuk hari-hari biasa, jalan santai, dan hal-hal sederhana yang membuat sepanjang tahun ini terasa istimewa.",
    mediaType: "photo",
    mediaSlotLabel: "Foto atau Video 05 (Menjelang akhir tahun)",
    botanicalVariant: "lavender",
  },
  {
    id: "tl-06",
    step: "06",
    monthChip: "Kini",
    dateLabel: "Sekarang • 11 Desember",
    title: "Selamat Ulang Tahun, Rara",
    story:
      "Dari Desember lalu sampai detik ini, terima kasih untuk setiap kenangan. Selamat 11 Desember dan selamat menyambut semua bab berikutnya bersama.",
    mediaType: "photo",
    mediaSlotLabel: "Foto atau Video 06 (Sekarang)",
    botanicalVariant: "eucalyptus",
  },
];
