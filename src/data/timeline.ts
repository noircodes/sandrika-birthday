export type TimelineMediaType = "photo" | "video";

export interface TimelineMediaItem {
  type: TimelineMediaType;
  /** Path di public/media/ (mis. "/media/desember-1.jpg" atau "/media/klip.mp4"). */
  src?: string;
  /** Gambar sampul opsional untuk video. */
  posterSrc?: string;
  slotLabel: string;
}

export interface TimelineMilestone {
  id: string;
  step: string;
  /** Label singkat pada penggaris lini masa Desember -> Kini (mis. "Des", "Mei", "Kini"). */
  monthChip: string;
  dateLabel: string;
  title: string;
  story: string;
  /** Bisa diisi lebih dari 1 foto atau video per linimasa. */
  media: TimelineMediaItem[];
  botanicalVariant: "wildflower" | "fern" | "olive" | "clover" | "lavender" | "eucalyptus";
  /** ID lagu opsional ("wildflower") yang terhubung ke momen ini. */
  trackId?: "wildflower";
}

export const RELATIONSHIP_TIMELINE: TimelineMilestone[] = [
  {
    id: "tl-01",
    step: "01",
    monthChip: "Jan",
    dateLabel: "Januari - Awal mula",
    title: "Obrolan pertama tentang WILDFLOWER",
    story:
      "Semuanya berawal dari membahas musik dan lagu WILDFLOWER milik Billie Eilish. Obrolan itu membuat kita terus berbicara, dan akhirnya kita mulai saling mengenal lebih dekat.",
    media: [
      {
        type: "photo",
        src: "/media/jan-1.jpg",
        slotLabel: "Foto atau Video 01a (Januari)",
      },
      {
        type: "photo",
        src: "/media/jan-2.jpg",
        slotLabel: "Foto atau Video 01b (Januari)",
      },
      {
        type: "photo",
        src: "/media/jan-3.jpg",
        slotLabel: "Foto atau Video 01c (Januari)",
      },
      {
        type: "photo",
        src: "/media/jan-4.jpg",
        slotLabel: "Foto atau Video 01d (Januari)",
      },
      {
        type: "photo",
        src: "/media/jan-5.jpg",
        slotLabel: "Foto atau Video 01e (Januari)",
      },
      {
        type: "photo",
        src: "/media/jan-6.jpg",
        slotLabel: "Foto atau Video 01f (Januari)",
      },
      {
        type: "photo",
        src: "/media/jan-7.jpg",
        slotLabel: "Foto atau Video 01g (Januari)",
      },
      {
        type: "photo",
        src: "/media/jan-8.jpg",
        slotLabel: "Foto atau Video 01h (Januari)",
      },
      {
        type: "photo",
        src: "/media/jan-9.jpg",
        slotLabel: "Foto atau Video 01i (Januari)",
      }
    ],
    botanicalVariant: "wildflower",
    trackId: "wildflower",
  },
  {
    id: "tl-02",
    step: "02",
    monthChip: "Mar",
    dateLabel: "Maret - Daily Life",
    title: "Hari-hari biasa yang terasa istimewa",
    story:
      "Bulan ini kita lagi sering-seringnya berkabar dan berbagi cerita. Kita juga mulai mengirimkan beberapa foto dan video lucu, yang membuat hari-hari biasa terasa lebih istimewa. ( tapi aslinya yang ngirim kamu doang si wkwk )",
    media: [
      {
        type: "photo",
        src: "/media/mar-1.jpg",
        slotLabel: "Foto atau Video 02a (Awal tahun)",
      },
      {
        type: "photo",
        src: "/media/mar-2.jpg",
        slotLabel: "Foto atau Video 02b (Awal tahun)",
      },
      {
        type: "photo",
        src: "/media/mar-3.jpg",
        slotLabel: "Foto atau Video 02c (Awal tahun)",
      },
      {
        type: "photo",
        src: "/media/mar-4.jpg",
        slotLabel: "Foto atau Video 02d (Awal tahun)",
      },
      {
        type: "photo",
        src: "/media/mar-5.jpg",
        slotLabel: "Foto atau Video 02e (Awal tahun)",
      },
      {
        type: "video",
        src: "/media/mar-6.mp4",
        slotLabel: "Foto atau Video 02f (Awal tahun)",
      }
    ],
    botanicalVariant: "fern",
  },
  {
    id: "tl-03",
    step: "03",
    monthChip: "April",
    dateLabel: "April - Yogyakarta",
    title: "Our first ever staycation",
    story:
      "Di bulan April, kita pergi ke Yogyakarta untuk staycation pertama kita. Kita mengunjungi beberapa tempat menarik, mencoba makanan yang jadi bucket list kita, dan menikmati waktu berkualitas bersama.",
    media: [
      {
        type: "photo",
        src: "/media/april-1.jpg",
        slotLabel: "Foto atau Video 03a (Pertengahan tahun)",
      },
      {
        type: "photo",
        src: "/media/april-2.jpg",
        slotLabel: "Foto atau Video 03b (Pertengahan tahun)",
      },
      {
        type: "photo",
        src: "/media/april-3.jpg",
        slotLabel: "Foto atau Video 03c (Pertengahan tahun)",
      },
      {
        type: "photo",
        src: "/media/april-4.jpg",
        slotLabel: "Foto atau Video 03d (Pertengahan tahun)",
      },
      {
        type: "photo",
        src: "/media/april-5.jpg",
        slotLabel: "Foto atau Video 03e (Pertengahan tahun)",
      }
    ],
    botanicalVariant: "olive",
  },
  {
    id: "tl-04",
    step: "04",
    monthChip: "Jun",
    dateLabel: "Juni - Momen spesial",
    title: "Random momen spesial yang bikin kita senyum-senyum sendiri",
    story:
      "Suka banget foto-fotoin candid kamu, dan pas kamu nangkep kamera, kamu selalu malu-malu, tapi lucu hehe. Walaupun setiap momen bareng kamu itu sebenernya spesial banget",
    media: [
      {
        type: "photo",
        src: "/media/jun-1.jpg",
        slotLabel: "Foto atau Video 04a (Momen spesial)",
      },
      {
        type: "photo",
        src: "/media/jun-2.jpg",
        slotLabel: "Foto atau Video 04b (Momen spesial)",
      },
      {
        type: "photo",
        src: "/media/jun-3.jpg",
        slotLabel: "Foto atau Video 04c (Momen spesial)",
      },
      {
        type: "photo",
        src: "/media/jun-4.jpg",
        slotLabel: "Foto atau Video 04d (Momen spesial)",
      }
    ],
    botanicalVariant: "clover",
  },
  {
    id: "tl-05",
    step: "05",
    monthChip: "Jul",
    dateLabel: "Juli -  Achievements",
    title: "Hari pertama event lari 3K",
    story:
      "Ini adalah hari pertama kamu mengikuti event lari, dan kamu berhasil menyelesaikan 3K! Aku bangga banget sama kamu!",
    media: [
      {
        type: "photo",
        src: "/media/jul-1.jpg",
        slotLabel: "Foto atau Video 05a (Menjelang akhir tahun)",
      },
      {
        type: "photo",
        src: "/media/jul-2.jpg",
        slotLabel: "Foto atau Video 05b (Menjelang akhir tahun)",
      },
      {
        type: "photo",
        src: "/media/jul-3.jpg",
        slotLabel: "Foto atau Video 05c (Menjelang akhir tahun)",
      },
      {
        type: "photo",
        src: "/media/jul-4.jpg",
        slotLabel: "Foto atau Video 05d (Menjelang akhir tahun)",
      }
    ],
    botanicalVariant: "lavender",
  },
  {
    id: "tl-06",
    step: "06",
    monthChip: "Kini",
    dateLabel: "Sekarang • 11 Desember",
    title: "Selamat Ulang Tahun, Sayangku!",
    story:
      "Dari Desember lalu sampai detik ini, terima kasih untuk setiap kenangan. Selamat 11 Desember dan selamat menyambut semua bab berikutnya bersama.",
    media: [
      {
        type: "photo",
        src: "/media/now-1.jpg",
        slotLabel: "Foto atau Video 06a (Sekarang)",
      },
      {
        type: "photo",
        src: "/media/now-2.jpg",
        slotLabel: "Foto atau Video 06b (Sekarang)",
      },
      {
        type: "photo",
        src: "/media/now-3.jpg",
        slotLabel: "Foto atau Video 06c (Sekarang)",
      }
    ],
    botanicalVariant: "eucalyptus",
  },
];
