export const UNLOCK_CONFIG = {
  recipientName: "Rara",
  birthdayDate: "11 Desember",
  question: "Lagu apa yang memulai obrolan pertama kita?",
};

export interface StorySlide {
  id: string;
  tag: string;
  title: string;
  body: string;
  detail: string;
}

export const STORY_SLIDES: StorySlide[] = [
  {
    id: "slide-1",
    tag: "Bab 01 • Awal Cerita",
    title: "Semua dimulai dari WILDFLOWER.",
    body: "Sebelum semua candaan kecil dan telepon larut malam kita, ada satu obrolan tentang musik dan satu lagu Billie Eilish yang membuat kita terus berbicara.",
    detail: "Ketuk Berikutnya untuk lanjut, atau ketuk piringan hitam untuk memutar atau menjeda lagu.",
  },
  {
    id: "slide-2",
    tag: "Bab 02 • Lagu Kita",
    title: "Backsound WILDFLOWER menemani ceritamu.",
    body: "Dari obrolan pertama itu sampai semua lagu favoritmu seperti .Feast, Hindia, dan Arctic Monkeys, musik selalu jadi bagian dari cerita kita.",
    detail: "Backsound Billie Eilish - WILDFLOWER akan terus berputar lembut selama kamu membuka halaman ini.",
  },
  {
    id: "slide-3",
    tag: "Bab 03 • 11 Desember",
    title: "Dibuat khusus untuk dibuka di tanganmu.",
    body: "Selamat ulang tahun, Rara. Telusuri lini masa kita, balik setiap Polaroid untuk membaca catatannya, lalu tiup lilin di halaman terakhir.",
    detail: "Siap? Langsung masuk ke lini masa kita di bawah ini.",
  },
];

export const BIRTHDAY_LETTER = {
  heading: "Untuk Rara, di 11 Desember",
  salutation: "Halo Sayang,",
  paragraphs: [
    "Selamat ulang tahun, sayang. Di umur palindromemu ini, I feel like I'm the luckiest person alive to to be part of your birthday and to have you in my life.",
    "Terima kasih untuk setiap momen yang kamu bagikan, setiap tawa yang datang tiba-tiba, dan caramu membuat hari yang sibuk terasa jauh lebih tenang hanya dengan hadir di dekatku.",
    "Aku menyisakan ruang di tumpukan Polaroid supaya kita bisa terus mengisinya dengan foto-foto nyata dari tahun ini dan semua 11 Desember berikutnya.",
    "Suka banget sama senyum manismuu, aku akan menjaga senyum itu tetap ada di wajahmuu buat selamanyaa. You deserve all the happiness in the world, and I will always be here to support you in every step of your journey.",
  ],
  closing: "Will always support you,",
  signature: "Bububmu, Ilham",
  wishRevealTitle: "Harapanku di tahun barumu",
  wishRevealBody:
    "Semoga tahun baru usiamu membawa kebahagiaan yang tak terhitung, sehat selalu, dan semua impianmu menjadi kenyataan. Aku akan selalu ada di sisimu, mendukungmu dalam setiap langkah.",
  wishFootnote: "11 Desember • For my Beloved Rara",
};
