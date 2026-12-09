export type CharacterId = "jaka" | "tio" | "laras" | "mamat";

export type SceneId =
  | "hook_ruler"
  | "terrace_normal"
  | "terrace_zing"
  | "giant_terrace"
  | "jaka_rice"
  | "tio_parachute"
  | "warning_shift"
  | "tea_trap"
  | "tio_surface"
  | "tea_trapped"
  | "cat_quake"
  | "cat_godzilla"
  | "cockroach_boss"
  | "chaos_run"
  | "laras_cup"
  | "cta";

export type TimelineSegment = {
  start: number;
  end: number;
  text: string;
  highlight: string;
  scene: SceneId;
  speaker: CharacterId | null;
  bubble: string | null;
};

export const VIDEO_FPS = 30;
export const TOTAL_FRAMES = 3000;

export const TIMELINE: TimelineSegment[] = [
  {
    "start": 0,
    "end": 74,
    "text": "Bayangin pagi ini lo bangun tidur...",
    "highlight": "bangun tidur...",
    "scene": "hook_ruler",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 74,
    "end": 175,
    "text": "terus sadar tubuh lo menyusut jadi cuman 1 sentimeter,",
    "highlight": "1 sentimeter,",
    "scene": "hook_ruler",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 175,
    "end": 272,
    "text": "persis seukuran semut! Seru atau mimpi buruk?",
    "highlight": "seukuran semut!",
    "scene": "hook_ruler",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 272,
    "end": 360,
    "text": "Lagi asik nongkrong di teras rumah Pak Mamat,",
    "highlight": "teras rumah Pak Mamat,",
    "scene": "terrace_normal",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 360,
    "end": 412,
    "text": "tiba-tiba... ZING!",
    "highlight": "ZING!",
    "scene": "terrace_zing",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 412,
    "end": 527,
    "text": "Jaka, Tio, Laras sama Pak Mamat langsung mengecil barengan!",
    "highlight": "mengecil barengan!",
    "scene": "terrace_zing",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 527,
    "end": 619,
    "text": "Seketika, ubin teras berubah jadi lapangan bola,",
    "highlight": "lapangan bola,",
    "scene": "giant_terrace",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 619,
    "end": 727,
    "text": "dan 1 potong tahu isi kelihatan segede rumah 2 lantai!",
    "highlight": "rumah 2 lantai!",
    "scene": "giant_terrace",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 727,
    "end": 787,
    "text": "Awalnya Jaka seneng banget.",
    "highlight": "seneng banget.",
    "scene": "jaka_rice",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 787,
    "end": 902,
    "text": "\"Gila! Sebungkus mi instan cukup buat makan se-RT sebulan!\"",
    "highlight": "makan se-RT sebulan!",
    "scene": "jaka_rice",
    "speaker": "jaka",
    "bubble": "Gila! Sebungkus mi cukup buat se-RT sebulan!"
  },
  {
    "start": 902,
    "end": 1014,
    "text": "teriaknya sambil meluk sebutir nasi segede bantal guling.",
    "highlight": "sebutir nasi",
    "scene": "jaka_rice",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1014,
    "end": 1115,
    "text": "Gak cuma itu, Tio langsung ngejelasin fakta gilanya.",
    "highlight": "fakta gilanya.",
    "scene": "tio_parachute",
    "speaker": "tio",
    "bubble": "Sebenernya ada keuntungan fisika loh!"
  },
  {
    "start": 1115,
    "end": 1223,
    "text": "Kalau lo jatuh dari meja makan setinggi gedung 100 lantai,",
    "highlight": "gedung 100 lantai,",
    "scene": "tio_parachute",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1223,
    "end": 1291,
    "text": "lo gak bakal luka sedikit pun!",
    "highlight": "gak bakal luka",
    "scene": "tio_parachute",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1291,
    "end": 1428,
    "text": "Karena badan lo super ringan, udara nahan tubuh lo kayak parasut alami.",
    "highlight": "parasut alami.",
    "scene": "tio_parachute",
    "speaker": "tio",
    "bubble": "Udara jadi parasut alami!"
  },
  {
    "start": 1428,
    "end": 1543,
    "text": "Eits, jangan seneng dulu... masalah aslinya baru dimulai.",
    "highlight": "masalah aslinya",
    "scene": "warning_shift",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1543,
    "end": 1638,
    "text": "Pas Jaka mau minum dari tumpahan es teh di lantai,",
    "highlight": "tumpahan es teh",
    "scene": "tea_trap",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1638,
    "end": 1699,
    "text": "dia malah kesedot masuk!",
    "highlight": "kesedot masuk!",
    "scene": "tea_trap",
    "speaker": "jaka",
    "bubble": "TOLONG! BLUB BLUB!!"
  },
  {
    "start": 1699,
    "end": 1774,
    "text": "Tio teriak: \"Jangan disentuh, Jak!\"",
    "highlight": "Jangan disentuh, Jak!",
    "scene": "tio_surface",
    "speaker": "tio",
    "bubble": "Jangan disentuh, Jak!!"
  },
  {
    "start": 1774,
    "end": 1920,
    "text": "Buat makhluk sekecil kita, tegangan permukaan air lengketnya kayak lem raksasa!",
    "highlight": "lem raksasa!",
    "scene": "tio_surface",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1920,
    "end": 2043,
    "text": "Jaka pun kejebak di dalam gelembung es teh sambil megap-megap.",
    "highlight": "gelembung es teh",
    "scene": "tea_trapped",
    "speaker": "jaka",
    "bubble": "Gak bisa keluar...!!"
  },
  {
    "start": 2043,
    "end": 2170,
    "text": "Dan puncak horornya? Tiba-tiba tanah bergetar... DUG! DUG! DUG!",
    "highlight": "DUG! DUG! DUG!",
    "scene": "cat_quake",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 2170,
    "end": 2265,
    "text": "Kucing oren peliharaan Pak Mamat jalan mendekat,",
    "highlight": "Kucing oren",
    "scene": "cat_godzilla",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 2265,
    "end": 2346,
    "text": "sekarang ukurannya segede Godzilla!",
    "highlight": "segede Godzilla!",
    "scene": "cat_godzilla",
    "speaker": "mamat",
    "bubble": "MPUS! INI BAPAK, PUS!!"
  },
  {
    "start": 2346,
    "end": 2449,
    "text": "Ditambah lagi, dari balik sapu muncul bos terakhir...",
    "highlight": "bos terakhir...",
    "scene": "cockroach_boss",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 2449,
    "end": 2530,
    "text": "kecoak yang mulai ngebuka sayapnya!",
    "highlight": "ngebuka sayapnya!",
    "scene": "cockroach_boss",
    "speaker": "jaka",
    "bubble": "DIA BISA TERBANG!! KABUUUR!!"
  },
  {
    "start": 2530,
    "end": 2610,
    "text": "Semua langsung lari tunggang-langgang,",
    "highlight": "lari tunggang-langgang,",
    "scene": "chaos_run",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 2610,
    "end": 2731,
    "text": "kecuali Laras yang santainya manjat masuk ke gelas plastik kosong",
    "highlight": "gelas plastik kosong",
    "scene": "laras_cup",
    "speaker": "laras",
    "bubble": "Aman. Sinyal masih 4G."
  },
  {
    "start": 2731,
    "end": 2811,
    "text": "buat ngumpet sambil tetep scroll HP.",
    "highlight": "tetep scroll HP.",
    "scene": "laras_cup",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 2811,
    "end": 2977,
    "text": "Menurut lo, kalau beneran mengecil seukuran semut, bisa bertahan berapa hari? Komen di bawah!",
    "highlight": "bertahan berapa hari?",
    "scene": "cta",
    "speaker": null,
    "bubble": null
  }
];

export const getActiveSegment = (frame: number): TimelineSegment => {
  const found = TIMELINE.find((seg) => frame >= seg.start && frame < seg.end);
  return found ?? TIMELINE[TIMELINE.length - 1];
};
