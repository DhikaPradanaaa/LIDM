/* ===== INA-C GAME ENGINE — Vanilla JS ===== */
/* Blueprint v2.1.0 | Story Engine + State Manager + UI Controller */

'use strict';

// ============================================================
// GAME STATE
// ============================================================
const gameState = {
  playerName: '',
  selectedAvatar: 'girl-happy',
  selectedTheme: 'purple',
  currentScenarioId: null,
  currentNodeIndex: 0,
  emotionHistory: [],
  emotionWeights: {
    menarik_diri: 0,
    ragu_observasi: 0,
    proaktif_bertanya: 0,
    konfrontatif_impulsif: 0,
    empati: 0,
    asertif: 0,
    regulasi_diri: 0,
  },
  choicesMade: [],
  sessionStart: null,
  isTyping: false,
  autoAdvance: false,
  dominantEmotion: null,
  bisindoVisible: false,
  settingsVisible: false,
  currentNodes: [],
  lastNodeTime: null,
  completedScenarios: JSON.parse(localStorage.getItem('ina_completed') || '[]'),
};

// ============================================================
// THEME PALETTES
// ============================================================
const THEMES = {
  purple: { primary: '#6C63FF', secondary: '#A29BFE' },
  teal:   { primary: '#00CEC9', secondary: '#55EFC4' },
  pink:   { primary: '#E84393', secondary: '#FD79A8' },
  gold:   { primary: '#E67E22', secondary: '#FFD93D' },
  blue:   { primary: '#0984E3', secondary: '#74B9FF' },
};

// ============================================================
// EMOTION CONFIGS
// ============================================================
const EMOTION_CONFIG = {
  menarik_diri: {
    color: '#74B9FF', emoji: '🌧️', label: 'Menarik Diri',
    insight: 'Saat merasa ingin sendiri, itu wajar dan manusiawi. Mengenali kebutuhan dirimu adalah langkah yang berani dan penuh kesadaran diri.',
    tip: 'Coba tuliskan 1 hal yang kamu rasakan hari ini — sebuah kata pun sudah cukup untuk memulai perjalanan memahami dirimu.',
  },
  proaktif_bertanya: {
    color: '#55EFC4', emoji: '✨', label: 'Proaktif',
    insight: 'Kamu memilih untuk terhubung dengan orang lain meski tidak mudah! Keberanian seperti ini perlahan membangun hubungan yang hangat dan bermakna.',
    tip: 'Teruskan keberanian kecilmu — setiap sapaan adalah jembatan baru menuju persahabatan yang lebih erat.',
  },
  ragu_observasi: {
    color: '#FDCB6E', emoji: '🔍', label: 'Observasi',
    insight: 'Mengamati sebelum bertindak itu cerdas dan penuh kehati-hatian. Kamu memproses situasi dengan pikiran yang tenang dan jernih.',
    tip: 'Observasi adalah kekuatan — tapi jangan ragu untuk melangkah saat hatimu sudah siap. Kepercayaan dirimu akan tumbuh pelan-pelan.',
  },
  empati: {
    color: '#FD79A8', emoji: '💕', label: 'Empati',
    insight: 'Kamu sangat peka terhadap perasaan orang lain dan memilih untuk memahami sebelum menghakimi. Empati adalah kekuatan terbesar dalam setiap hubungan.',
    tip: 'Kepekaan emosionalmu adalah anugerah yang luar biasa — terus kembangkan dengan benar-benar mendengarkan tanpa distraksi.',
  },
  asertif: {
    color: '#6C63FF', emoji: '💬', label: 'Asertif',
    insight: 'Kamu menyampaikan perasaan dengan cara yang jelas, jujur, dan tetap menghormati orang lain. Itu adalah komunikasi yang sehat dan dewasa.',
    tip: 'Komunikasi asertif membutuhkan latihan — dan kamu sudah memulainya dengan luar biasa! Teruslah berlatih mengungkapkan kebutuhan dan perasaanmu.',
  },
  regulasi_diri: {
    color: '#55EFC4', emoji: '🌿', label: 'Regulasi Diri',
    insight: 'Kamu memilih untuk menenangkan diri sebelum bereaksi secara impulsif. Itu adalah tanda kematangan emosi yang sangat kuat dan patut dibanggakan.',
    tip: 'Teknik pernapasan 3-4-5 (hirup 3 detik, tahan 4 detik, hembuskan 5 detik) bisa sangat membantu kapan pun emosi terasa memuncak.',
  },
  konfrontatif_impulsif: {
    color: '#FF6B6B', emoji: '⚡', label: 'Reaktif',
    insight: 'Emosi yang kuat dan meledak-ledak itu sangat manusiawi dan wajar terjadi. Yang terpenting adalah kita belajar mengenali dan perlahan mengendalikannya dengan bijak.',
    tip: 'Ketika amarah datang, coba berhitung 1-10 dalam hati sebelum bereaksi — beri dirimu ruang dan waktu untuk berpikir lebih jernih.',
  },
};

// ============================================================
// SCENARIO DATA — Expanded v2.1
// ============================================================
const SCENARIOS = {

  // ============================================================
  // SKENARIO 1: JAM ISTIRAHAT DI KANTIN (diperluas)
  // ============================================================
  kantin: {
    id: 'SCN_01_KANTIN',
    title: 'Jam Istirahat di Kantin',
    bgImage: 'assets/img/bg_kantin_siang.png',
    hudTitle: 'Jam Istirahat',
    nodes: [
      {
        id: 'k_001',
        type: 'dialogue',
        speaker: null,
        text: 'Senin siang. Bel istirahat baru saja berbunyi — bunyinya memang tidak bisa kamu dengar, tapi kamu tahu dari cara semua orang tiba-tiba bergerak.',
        sprite: 'assets/img/mc_girl_confused.png',
        speakerAvatar: null,
        emotion: 'neutral',
        next: 'k_002',
      },
      {
        id: 'k_002',
        type: 'dialogue',
        speaker: null,
        text: 'Kantin sudah ramai. Teman-teman asyik tertawa dan mengobrol — suara dan gerakan bibir mereka semua bercampur jadi satu hiruk-pikuk yang sulit dibaca.',
        sprite: 'assets/img/mc_girl_confused.png',
        speakerAvatar: null,
        emotion: 'confused',
        next: 'k_003',
      },
      {
        id: 'k_003',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu berdiri di depan pintu kantin. Perutmu lapar, tapi hatimu lebih berat. Hampir semua meja sudah penuh. Ada satu meja di pojok masih ada satu kursi kosong.',
        sprite: 'assets/img/mc_girl_confused.png',
        speakerAvatar: 'assets/img/mc_girl_confused.png',
        emotion: 'confused',
        next: 'k_004',
      },
      {
        id: 'k_004',
        type: 'choice',
        prompt: 'Apa yang ingin kamu lakukan?',
        sprite: 'assets/img/mc_girl_confused.png',
        choices: [
          {
            id: 'ch_k_withdraw',
            emoji: '🚶', label: 'Pergi ke pojok sendiri',
            emotionLabel: 'Menarik Diri',
            category: 'menarik_diri',
            accent: '#74B9FF',
            next: 'k_005_W',
          },
          {
            id: 'ch_k_observe',
            emoji: '👀', label: 'Amati situasi dulu',
            emotionLabel: 'Observasi',
            category: 'ragu_observasi',
            accent: '#FDCB6E',
            next: 'k_005_O',
          },
          {
            id: 'ch_k_engage',
            emoji: '👋', label: 'Langsung gabung meja Rina',
            emotionLabel: 'Proaktif',
            category: 'proaktif_bertanya',
            accent: '#55EFC4',
            next: 'k_005_E',
          },
        ],
      },

      // ===== JALUR W — Menarik Diri =====
      {
        id: 'k_005_W',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu memilih pojok paling sepi. Lebih aman di sana. Kamu mengeluarkan HP dan berpura-pura sibuk scrolling.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'k_006_W',
      },
      {
        id: 'k_006_W',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Tiba-tiba ada notifikasi dari grup kelas. Rina mengirim foto — foto teman-teman yang sedang tertawa bersama. Tanpa kamu.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'k_007_W',
      },
      {
        id: 'k_007_W',
        type: 'dialogue',
        speaker: null,
        text: 'Perasaan itu datang lagi — seperti ada tembok kaca di antara kamu dan mereka. Kamu bisa melihat segalanya, tapi tidak bisa menyentuhnya.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: null,
        emotion: 'sad',
        next: 'k_008_W',
      },
      {
        id: 'k_008_W',
        type: 'choice',
        prompt: 'Apa yang kamu lakukan dengan perasaan itu?',
        sprite: 'assets/img/mc_girl_sad.png',
        choices: [
          {
            id: 'ch_kW_reply',
            emoji: '💬', label: 'Balas foto di grup',
            emotionLabel: 'Mencoba Terhubung',
            category: 'proaktif_bertanya',
            accent: '#55EFC4',
            next: 'k_009_WA',
          },
          {
            id: 'ch_kW_ignore',
            emoji: '📵', label: 'Simpan HP, diam saja',
            emotionLabel: 'Menarik Diri',
            category: 'menarik_diri',
            accent: '#74B9FF',
            next: 'k_009_WB',
          },
          {
            id: 'ch_kW_write',
            emoji: '✏️', label: 'Tulis perasaan di buku',
            emotionLabel: 'Refleksi',
            category: 'ragu_observasi',
            accent: '#FDCB6E',
            next: 'k_009_WC',
          },
        ],
      },
      {
        id: 'k_009_WA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu mengetik emoji 😊 dan mengirimnya ke grup. Jantungmu berdegup menunggu. Lima menit berlalu. Tiba-tiba Rina membalas: "Eh, kamu di mana? Sini!"',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'k_010_WA',
      },
      {
        id: 'k_010_WA',
        type: 'dialogue',
        speaker: 'Rina',
        text: 'Ayo ke sini! Kami tunggu kamu dari tadi!',
        sprite: 'assets/img/rina_character.png',
        speakerAvatar: 'assets/img/rina_character.png',
        emotion: 'happy',
        next: 'k_011_WA',
      },
      {
        id: 'k_011_WA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Ternyata mereka menyadari ketidakhadiranmu. Kamu bangkit, melangkah ke meja mereka — dan tembok kaca itu perlahan mencair.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'checkpoint_kantin',
      },
      {
        id: 'k_009_WB',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu menyimpan HP. Menatap makananmu yang sudah dingin. Waktu istirahat terasa sangat panjang hari ini.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'k_010_WB',
      },
      {
        id: 'k_010_WB',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Tapi di sudut hatimu, kamu bertanya-tanya: "Apakah mereka akan menyadari kalau aku ada di sini?"',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'checkpoint_kantin',
      },
      {
        id: 'k_009_WC',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu membuka buku catatan kecilmu dan menulis: "Hari ini aku merasa tidak terlihat. Seperti bayangan yang tidak ada wujudnya."',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'k_010_WC',
      },
      {
        id: 'k_010_WC',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Menuliskan perasaan itu terasa seperti melepas beban kecil. Kamu bernapas lebih lega — meski situasinya belum berubah, pikiranmu sedikit lebih tenang.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'checkpoint_kantin',
      },

      // ===== JALUR O — Observasi =====
      {
        id: 'k_005_O',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu berhenti sejenak di dekat pintu. Memperhatikan. Di meja pojok, ada Rina yang sedang sendirian — terlihat gelisah mencari-cari sesuatu di tasnya.',
        sprite: 'assets/img/mc_girl_confused.png',
        speakerAvatar: 'assets/img/mc_girl_confused.png',
        emotion: 'confused',
        next: 'k_006_O',
      },
      {
        id: 'k_006_O',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Rina terlihat panik. Wajahnya memerah. Dia membolak-balik isi tas berulang kali. Sepertinya ada sesuatu yang hilang.',
        sprite: 'assets/img/mc_girl_confused.png',
        speakerAvatar: 'assets/img/mc_girl_confused.png',
        emotion: 'confused',
        next: 'k_007_O',
      },
      {
        id: 'k_007_O',
        type: 'choice',
        prompt: 'Kamu memperhatikan Rina yang terlihat panik. Apa yang kamu lakukan?',
        sprite: 'assets/img/mc_girl_confused.png',
        choices: [
          {
            id: 'ch_kO_help',
            emoji: '🤝', label: 'Hampiri dan tawarkan bantuan',
            emotionLabel: 'Empati',
            category: 'empati',
            accent: '#FD79A8',
            next: 'k_008_OA',
          },
          {
            id: 'ch_kO_watch',
            emoji: '👁️', label: 'Tetap amati dari jauh',
            emotionLabel: 'Observasi',
            category: 'ragu_observasi',
            accent: '#FDCB6E',
            next: 'k_008_OB',
          },
        ],
      },
      {
        id: 'k_008_OA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu mendekati Rina. Mengetuk meja pelan agar dia tahu ada orang di sana. Rina mendongak — matanya merah.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'brave',
        next: 'k_009_OA',
      },
      {
        id: 'k_009_OA',
        type: 'dialogue',
        speaker: 'Rina',
        text: 'Eh... kamu! Aku panik banget. Dompetku hilang. Aku sudah cari ke mana-mana...',
        sprite: 'assets/img/rina_character.png',
        speakerAvatar: 'assets/img/rina_character.png',
        emotion: 'sad',
        next: 'k_010_OA',
      },
      {
        id: 'k_010_OA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu ikut membantu mencari. Lima menit kemudian, kamu menemukan dompetnya terselip di antara buku-buku di tas.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'k_011_OA',
      },
      {
        id: 'k_011_OA',
        type: 'dialogue',
        speaker: 'Rina',
        text: 'Makasih banyak! Kamu penyelamatku hari ini! Duduk sini yuk, bareng aku!',
        sprite: 'assets/img/rina_character.png',
        speakerAvatar: 'assets/img/rina_character.png',
        emotion: 'happy',
        next: 'k_012_OA',
      },
      {
        id: 'k_012_OA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Dari sekadar mengamati, kamu menemukan cara masuk yang jauh lebih alami. Terkadang, kepekaan adalah pintu terbaik menuju pertemanan.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'checkpoint_kantin',
      },
      {
        id: 'k_008_OB',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu memilih untuk tidak ikut campur. Rina akhirnya menemukan dompetnya sendiri — tapi sempat terlihat kelelahan dan sangat lega.',
        sprite: 'assets/img/mc_girl_confused.png',
        speakerAvatar: 'assets/img/mc_girl_confused.png',
        emotion: 'confused',
        next: 'k_009_OB',
      },
      {
        id: 'k_009_OB',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Saat mata Rina bertemu matamu secara tidak sengaja, dia tersenyum kecil. Kamu tersenyum balik. Mungkin itu sudah cukup untuk hari ini.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'checkpoint_kantin',
      },

      // ===== JALUR E — Engage (Proaktif) =====
      {
        id: 'k_005_E',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu menarik napas panjang. Jantungmu berdegup lebih kencang dari biasanya. Tapi kakimu melangkah — maju.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'brave',
        next: 'k_006_E',
      },
      {
        id: 'k_006_E',
        type: 'dialogue',
        speaker: 'Rina',
        text: 'Oh hei! Sini duduk bareng kami! Kita lagi ngomongin lomba seni minggu depan.',
        sprite: 'assets/img/rina_character.png',
        speakerAvatar: 'assets/img/rina_character.png',
        emotion: 'happy',
        next: 'k_007_E',
      },
      {
        id: 'k_007_E',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu duduk. Awalnya canggung — kamu mencoba membaca bibir mereka, tapi pembicaraan bergerak cepat. Rina menyadarinya.',
        sprite: 'assets/img/mc_girl_confused.png',
        speakerAvatar: 'assets/img/mc_girl_confused.png',
        emotion: 'confused',
        next: 'k_008_E',
      },
      {
        id: 'k_008_E',
        type: 'dialogue',
        speaker: 'Rina',
        text: 'Oh sorry! Aku lupa bicara lebih pelan. Kita lagi ngomongin: mau ikut lomba lukis tidak? Kamu jago banget lho!',
        sprite: 'assets/img/rina_character.png',
        speakerAvatar: 'assets/img/rina_character.png',
        emotion: 'happy',
        next: 'k_009_E',
      },
      {
        id: 'k_009_E',
        type: 'choice',
        prompt: 'Rina mengajakmu ikut lomba. Bagaimana responsmu?',
        sprite: 'assets/img/mc_girl_happy.png',
        choices: [
          {
            id: 'ch_kE_yes',
            emoji: '🎨', label: 'Iya! Aku mau ikut!',
            emotionLabel: 'Proaktif',
            category: 'proaktif_bertanya',
            accent: '#55EFC4',
            next: 'k_010_EA',
          },
          {
            id: 'ch_kE_maybe',
            emoji: '🤔', label: 'Pikir-pikir dulu...',
            emotionLabel: 'Observasi',
            category: 'ragu_observasi',
            accent: '#FDCB6E',
            next: 'k_010_EB',
          },
        ],
      },
      {
        id: 'k_010_EA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Wajah Rina langsung bersinar. Semua orang di meja bertepuk tangan kecil. Kamu merasakan hangatnya diterima dengan tulus — dan itu luar biasa.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'k_011_EA',
      },
      {
        id: 'k_011_EA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Ternyata, langkah kecil yang awalnya terasa berat itu membawa kamu ke momen yang tidak pernah kamu bayangkan sebelumnya.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'checkpoint_kantin',
      },
      {
        id: 'k_010_EB',
        type: 'dialogue',
        speaker: 'Narator',
        text: '"Nanti aku kabarin ya." Rina mengangguk santai. "Oke, pintu selalu terbuka." Tidak ada tekanan. Tidak ada penghakiman.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'k_011_EB',
      },
      {
        id: 'k_011_EB',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Siang itu kamu makan bersama mereka. Tidak semua percakapan bisa kamu ikuti, tapi kehangatan di meja itu — itu bisa kamu rasakan dengan jelas.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'checkpoint_kantin',
      },

      // ===== CHECKPOINT & ENDING =====
      {
        id: 'checkpoint_kantin',
        type: 'checkpoint',
        next: 'k_epilog_1',
      },
      {
        id: 'k_epilog_1',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Bel masuk berbunyi. Kamu berjalan kembali ke kelas dengan membawa perasaan yang tidak sama dengan saat kamu datang tadi.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'k_epilog_2',
      },
      {
        id: 'k_epilog_2',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Apapun yang terjadi siang ini — entah kamu membuka diri atau memilih untuk sendiri — kamu mengenali perasaanmu. Dan itu sudah lebih dari cukup.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'kantin_ending',
      },
      {
        id: 'kantin_ending',
        type: 'ending',
      },
    ],
  },

  // ============================================================
  // SKENARIO 2: PERTENGKARAN DENGAN SAHABAT (diperluas)
  // ============================================================
  koridor: {
    id: 'SCN_02_KORIDOR',
    title: 'Pertengkaran dengan Sahabat',
    bgImage: 'assets/img/bg_koridor_pagi.png',
    hudTitle: 'Koridor Sekolah',
    nodes: [
      {
        id: 'kor_001',
        type: 'dialogue',
        speaker: null,
        text: 'Selasa pagi. Koridor sekolah masih sepi sebelum kelas pertama dimulai. Kamu menunggu Dika — sahabatmu sejak SD.',
        sprite: 'assets/img/mc_girl_confused.png',
        speakerAvatar: null,
        emotion: 'neutral',
        next: 'kor_002',
      },
      {
        id: 'kor_002',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kemarin, kamu sendirian di lapangan untuk latihan ekskul — karena Dika tidak menyampaikan perubahan jadwal. Kamu menunggu satu jam penuh di bawah terik matahari.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'kor_003',
      },
      {
        id: 'kor_003',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Dika muncul dari ujung koridor. Dia terlihat canggung — matanya menghindari tatapanmu. Lalu berjalan mendekat dengan langkah hati-hati.',
        sprite: 'assets/img/dika_character.png',
        speakerAvatar: 'assets/img/dika_character.png',
        emotion: 'sad',
        next: 'kor_004',
      },
      {
        id: 'kor_004',
        type: 'dialogue',
        speaker: 'Dika',
        text: 'Hei... aku minta maaf ya. Aku kemarin lupa kasih tahu. Maaf banget...',
        sprite: 'assets/img/dika_character.png',
        speakerAvatar: 'assets/img/dika_character.png',
        emotion: 'sad',
        next: 'kor_005',
      },
      {
        id: 'kor_005',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Dika diam setelah itu. Tidak ada penjelasan lanjutan. Hanya dua kata "maaf banget" yang gantung di udara. Dadamu terasa panas.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'anger',
        next: 'kor_006',
      },
      {
        id: 'kor_006',
        type: 'choice',
        prompt: 'Kamu merespons Dika...',
        sprite: 'assets/img/mc_girl_sad.png',
        choices: [
          {
            id: 'ch_kor_shout',
            emoji: '😤', label: 'Lambaikan tangan keras — kamu marah!',
            emotionLabel: 'Konfrontatif',
            category: 'konfrontatif_impulsif',
            accent: '#FF6B6B',
            next: 'kor_007_A',
          },
          {
            id: 'ch_kor_write',
            emoji: '✏️', label: 'Tuliskan perasaanmu di buku',
            emotionLabel: 'Asertif',
            category: 'asertif',
            accent: '#6C63FF',
            next: 'kor_007_B',
          },
          {
            id: 'ch_kor_breathe',
            emoji: '🌿', label: 'Tarik napas panjang dulu',
            emotionLabel: 'Regulasi Diri',
            category: 'regulasi_diri',
            accent: '#55EFC4',
            next: 'kor_007_C',
          },
          {
            id: 'ch_kor_diam',
            emoji: '🚶', label: 'Berlalu tanpa berkata apa-apa',
            emotionLabel: 'Menarik Diri',
            category: 'menarik_diri',
            accent: '#74B9FF',
            next: 'kor_007_D',
          },
        ],
      },

      // ===== PATH A — Konfrontatif =====
      {
        id: 'kor_007_A',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu melambaikan tangan keras, menunjuk ke jam di dinding, lalu ke arah lapangan — ekspresimu sangat jelas menyatakan: "Aku menunggu satu jam!"',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'anger',
        next: 'kor_008_A',
      },
      {
        id: 'kor_008_A',
        type: 'dialogue',
        speaker: 'Dika',
        text: 'I-iya aku tahu... aku benar-benar minta maaf. Aku tadi—',
        sprite: 'assets/img/dika_character.png',
        speakerAvatar: 'assets/img/dika_character.png',
        emotion: 'sad',
        next: 'kor_009_A',
      },
      {
        id: 'kor_009_A',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Dika menunduk. Suasana jadi beku. Siswa-siswa lain di koridor mulai melirik. Amarahmu terluapkan, tapi kamu juga merasakan sesuatu yang tidak nyaman — menyesal.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'kor_010_A',
      },
      {
        id: 'kor_010_A',
        type: 'choice',
        prompt: 'Kamu melihat Dika menunduk. Apa yang kamu lakukan selanjutnya?',
        sprite: 'assets/img/mc_girl_sad.png',
        choices: [
          {
            id: 'ch_korA_forgive',
            emoji: '🤝', label: 'Tahan diri, ajak bicara baik-baik',
            emotionLabel: 'Regulasi Diri',
            category: 'regulasi_diri',
            accent: '#55EFC4',
            next: 'kor_011_AA',
          },
          {
            id: 'ch_korA_leave',
            emoji: '🚶', label: 'Pergi dulu — butuh waktu sendiri',
            emotionLabel: 'Menarik Diri',
            category: 'menarik_diri',
            accent: '#74B9FF',
            next: 'kor_011_AB',
          },
        ],
      },
      {
        id: 'kor_011_AA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu menarik napas dalam. Lalu menuliskan di HP dan menunjukkan ke Dika: "Aku kecewa. Tapi aku mau dengarkan penjelasanmu."',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'kor_012_AA',
      },
      {
        id: 'kor_012_AA',
        type: 'dialogue',
        speaker: 'Dika',
        text: 'Makasih... kemarin mama aku sakit mendadak dan aku panik. Aku harusnya tetap kasih tahu kamu. Maaf, aku benar-benar minta maaf.',
        sprite: 'assets/img/dika_character.png',
        speakerAvatar: 'assets/img/dika_character.png',
        emotion: 'sad',
        next: 'kor_013_AA',
      },
      {
        id: 'kor_013_AA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Oh. Kamu tidak tahu itu. Amarah di dadamu perlahan melunak — digantikan oleh sesuatu yang lebih hangat: pengertian.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'checkpoint_koridor',
      },
      {
        id: 'kor_011_AB',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu berbalik dan berjalan pergi. Hatimu masih panas — tapi di sudut lain, ada rasa tidak tenang. Konflik yang belum selesai terasa berat untuk dibawa seharian.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'checkpoint_koridor',
      },

      // ===== PATH B — Asertif =====
      {
        id: 'kor_007_B',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu membuka buku catatan kecilmu. Menuliskan dengan tenang dan memberikannya ke Dika untuk dibaca.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'kor_008_B',
      },
      {
        id: 'kor_008_B',
        type: 'dialogue',
        speaker: 'Narator',
        text: '"Aku kecewa kamu tidak kasih tahu. Aku menunggu satu jam di lapangan. Itu melelahkan dan menyakitkan. Tolong lain kali beritahu aku sebelumnya."',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'kor_009_B',
      },
      {
        id: 'kor_009_B',
        type: 'dialogue',
        speaker: 'Dika',
        text: 'Kamu benar... aku harusnya kasih tahu meski buru-buru. Mama aku sakit kemarin dan aku panik sampai lupa segalanya. Tapi itu bukan alasan untuk tidak kasih tahu kamu.',
        sprite: 'assets/img/dika_character.png',
        speakerAvatar: 'assets/img/dika_character.png',
        emotion: 'sad',
        next: 'kor_010_B',
      },
      {
        id: 'kor_010_B',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Dika membaca pesanmu berulang kali. Lalu mengangguk pelan — matanya berkaca-kaca. Kamu telah menyampaikan perasaanmu tanpa melukai, dan itu butuh keberanian yang nyata.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'kor_011_B',
      },
      {
        id: 'kor_011_B',
        type: 'choice',
        prompt: 'Dika terlihat menyesal dan menjelaskan situasinya. Kamu...',
        sprite: 'assets/img/mc_girl_calm.png',
        choices: [
          {
            id: 'ch_korB_empathy',
            emoji: '💕', label: 'Tanyakan keadaan mamanya',
            emotionLabel: 'Empati',
            category: 'empati',
            accent: '#FD79A8',
            next: 'kor_012_BA',
          },
          {
            id: 'ch_korB_ok',
            emoji: '👍', label: 'Terima maafnya, lanjut masuk kelas',
            emotionLabel: 'Asertif',
            category: 'asertif',
            accent: '#6C63FF',
            next: 'kor_012_BB',
          },
        ],
      },
      {
        id: 'kor_012_BA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu menuliskan: "Mama kamu sekarang sudah baikan?" Dika tersenyum kecil — lega ada yang peduli.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'kor_013_BA',
      },
      {
        id: 'kor_013_BA',
        type: 'dialogue',
        speaker: 'Dika',
        text: 'Udah mendingan. Makasih ya nanya... aku baru sadar kamu teman yang luar biasa.',
        sprite: 'assets/img/dika_character.png',
        speakerAvatar: 'assets/img/dika_character.png',
        emotion: 'happy',
        next: 'checkpoint_koridor',
      },
      {
        id: 'kor_012_BB',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu mengangguk. Mengulurkan tangan untuk bersalaman — tanda bahwa kamu menerima maafnya tanpa menyimpan dendam. Dika meraih tanganmu erat.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'checkpoint_koridor',
      },

      // ===== PATH C — Regulasi Diri =====
      {
        id: 'kor_007_C',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu menutup mata sejenak. Menarik napas dalam — satu, dua, tiga. Merasakan udara masuk dan keluar perlahan. Emosi itu ada, tapi kamu tidak membiarkannya menguasai.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'kor_008_C',
      },
      {
        id: 'kor_008_C',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Saat kamu membuka mata, pikiran sudah lebih jernih. Amarah masih ada, tapi tidak lagi membakar. Kamu siap untuk bicara.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'kor_009_C',
      },
      {
        id: 'kor_009_C',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu mengetuk bahu Dika pelan — menunjuk ke kursi di dekat sana. Isyarat untuk duduk dan bicara baik-baik.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'kor_010_C',
      },
      {
        id: 'kor_010_C',
        type: 'dialogue',
        speaker: 'Dika',
        text: 'Iya, ayo kita duduk. Aku mau jelaskan semuanya...',
        sprite: 'assets/img/dika_character.png',
        speakerAvatar: 'assets/img/dika_character.png',
        emotion: 'sad',
        next: 'kor_011_C',
      },
      {
        id: 'kor_011_C',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu mendengarkan — dengan sabar dan penuh perhatian. Dika menjelaskan tentang mamanya yang sakit, kepanikannya, dan rasa bersalahnya yang besar.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'kor_012_C',
      },
      {
        id: 'kor_012_C',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Karena kamu memilih untuk tenang terlebih dahulu, percakapan ini bisa terjadi. Karena kamu mengendalikan diri, sebuah persahabatan tidak berakhir hari ini.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'checkpoint_koridor',
      },

      // ===== PATH D — Menarik Diri =====
      {
        id: 'kor_007_D',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu tidak berkata apa-apa. Hanya memandang Dika beberapa detik — lalu berbalik dan berjalan pergi.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'kor_008_D',
      },
      {
        id: 'kor_008_D',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Dika tidak mengikutimu. Sepanjang pelajaran pertama, pikiranmu tidak bisa fokus. Kamu terus memikirkan wajah Dika yang terlihat hancur tadi.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'kor_009_D',
      },
      {
        id: 'kor_009_D',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Di satu sisi, kamu perlu waktu. Di sisi lain, diam juga bisa terasa seperti hukuman bagi orang yang sudah meminta maaf. Tidak ada pilihan yang mudah dalam konflik.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'checkpoint_koridor',
      },

      // ===== CHECKPOINT & EPILOG =====
      {
        id: 'checkpoint_koridor',
        type: 'checkpoint',
        next: 'kor_epilog_1',
      },
      {
        id: 'kor_epilog_1',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Konflik dengan sahabat adalah salah satu hal paling menyakitkan — karena yang menyakitimu adalah orang yang paling kamu percaya.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'kor_epilog_2',
      },
      {
        id: 'kor_epilog_2',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Tidak ada cara yang sempurna untuk merespons rasa sakit hati. Yang penting adalah kamu mengenali apa yang kamu rasakan — dan tidak menghukum dirimu sendiri atas pilihan yang kamu buat.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'koridor_ending',
      },
      {
        id: 'koridor_ending',
        type: 'ending',
      },
    ],
  },

  // ============================================================
  // SKENARIO 3: PRESENTASI DI DEPAN KELAS (BARU!)
  // ============================================================
  presentasi: {
    id: 'SCN_03_PRESENTASI',
    title: 'Presentasi di Depan Kelas',
    bgImage: 'assets/img/bg_sunset_school.png',
    hudTitle: 'Ruang Kelas',
    nodes: [
      {
        id: 'pres_001',
        type: 'dialogue',
        speaker: null,
        text: 'Rabu pagi. Hari yang sudah kamu takutkan selama seminggu terakhir akhirnya tiba. Hari presentasi tugas kelompok.',
        sprite: 'assets/img/mc_girl_confused.png',
        speakerAvatar: null,
        emotion: 'confused',
        next: 'pres_002',
      },
      {
        id: 'pres_002',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu, Rina, dan Dika mendapat giliran presentasi pertama. Kelompok lain sudah duduk rapi memperhatikan. Guru mengangguk memberi isyarat: mulai.',
        sprite: 'assets/img/mc_girl_confused.png',
        speakerAvatar: 'assets/img/mc_girl_confused.png',
        emotion: 'confused',
        next: 'pres_003',
      },
      {
        id: 'pres_003',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Jantungmu berdegup sangat kencang. Dua puluh pasang mata tertuju padamu. Rina memegang slide laptop, Dika siap dengan catatan. Tapi kamu... kamu membeku.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'confused',
        next: 'pres_004',
      },
      {
        id: 'pres_004',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu tahu isi materinya — kamu yang paling rajin riset. Tapi entah kenapa, saat ini rasanya semua itu terkunci di suatu tempat yang tidak bisa kamu jangkau.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'pres_005',
      },
      {
        id: 'pres_005',
        type: 'choice',
        prompt: 'Kamu membeku di depan kelas. Apa yang kamu lakukan?',
        sprite: 'assets/img/mc_girl_sad.png',
        choices: [
          {
            id: 'ch_pres_breathe',
            emoji: '🌬️', label: 'Tarik napas dan mulai perlahan',
            emotionLabel: 'Regulasi Diri',
            category: 'regulasi_diri',
            accent: '#55EFC4',
            next: 'pres_006_A',
          },
          {
            id: 'ch_pres_rina',
            emoji: '🤝', label: 'Beri isyarat ke Rina untuk mulai duluan',
            emotionLabel: 'Empati',
            category: 'empati',
            accent: '#FD79A8',
            next: 'pres_006_B',
          },
          {
            id: 'ch_pres_note',
            emoji: '📋', label: 'Pegang catatan dan baca langsung',
            emotionLabel: 'Asertif',
            category: 'asertif',
            accent: '#6C63FF',
            next: 'pres_006_C',
          },
          {
            id: 'ch_pres_panic',
            emoji: '😰', label: 'Berdiri diam — pikiran kosong',
            emotionLabel: 'Menarik Diri',
            category: 'menarik_diri',
            accent: '#74B9FF',
            next: 'pres_006_D',
          },
        ],
      },

      // ===== PATH A — Regulasi Diri: Tarik Napas =====
      {
        id: 'pres_006_A',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu menutup mata satu detik. Menarik napas. Perlahan membuka mata. Kamu sudah melakukan ini berkali-kali saat latihan — kamu bisa.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'pres_007_A',
      },
      {
        id: 'pres_007_A',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu mulai presentasi dengan isyarat tangan yang bersih dan jelas. Guru terlihat mengangguk-angguk. Rina memberikan dua jempol dari belakang.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'pres_008_A',
      },
      {
        id: 'pres_008_A',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Di tengah presentasi, seorang siswa tiba-tiba mengangkat tangan. Teman sekelasmu — Budi — yang terkenal kritis. Dia menunjuk layar dan membentuk kata-kata yang sulit kamu baca dari jarak ini.',
        sprite: 'assets/img/mc_girl_confused.png',
        speakerAvatar: 'assets/img/mc_girl_confused.png',
        emotion: 'confused',
        next: 'pres_009_A',
      },
      {
        id: 'pres_009_A',
        type: 'choice',
        prompt: 'Kamu tidak bisa membaca bibir Budi dari jauh. Apa yang kamu lakukan?',
        sprite: 'assets/img/mc_girl_confused.png',
        choices: [
          {
            id: 'ch_presA_ask',
            emoji: '✍️', label: 'Minta Budi tulis pertanyaannya',
            emotionLabel: 'Asertif',
            category: 'asertif',
            accent: '#6C63FF',
            next: 'pres_010_AA',
          },
          {
            id: 'ch_presA_rina',
            emoji: '🤝', label: 'Minta Rina bantu interpret',
            emotionLabel: 'Proaktif',
            category: 'proaktif_bertanya',
            accent: '#55EFC4',
            next: 'pres_010_AB',
          },
        ],
      },
      {
        id: 'pres_010_AA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu menunjuk ke papan tulis dan memberi isyarat untuk tulis. Budi mengangguk dan bangkit, lalu menuliskan pertanyaannya.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'pres_011_AA',
      },
      {
        id: 'pres_011_AA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu membaca, lalu menjawab dengan percaya diri — menggunakan data yang sudah kamu riset sendiri. Kelas tenang memperhatikan.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'pres_012_AA',
      },
      {
        id: 'pres_012_AA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Setelah presentasi selesai, guru berdiri dan bertepuk tangan. "Sangat komunikatif dan informatif. Kalian contoh yang baik untuk inklusivitas dalam presentasi."',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'checkpoint_presentasi',
      },
      {
        id: 'pres_010_AB',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu memberi kode ke Rina. Rina langsung mendekat dan berbisik ke telingamu — menginterpretasikan pertanyaan Budi.',
        sprite: 'assets/img/rina_character.png',
        speakerAvatar: 'assets/img/rina_character.png',
        emotion: 'happy',
        next: 'pres_011_AB',
      },
      {
        id: 'pres_011_AB',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu mengangguk dan menjawab dengan lancar. Kerja tim yang sempurna! Budi terlihat puas dengan jawabanmu.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'checkpoint_presentasi',
      },

      // ===== PATH B — Empati: Beri Isyarat ke Rina =====
      {
        id: 'pres_006_B',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu memberi kode halus ke Rina — mengedipkan mata dan mengangguk ke arah slide. Rina langsung memahami dan mulai berbicara.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'pres_007_B',
      },
      {
        id: 'pres_007_B',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Saat mendengarkan Rina berbicara, kamu perlahan menstabilkan napasmu. Tubuhmu tidak lagi sekaku tadi. Kamu merasakan kepanikanmu mereda.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'pres_008_B',
      },
      {
        id: 'pres_008_B',
        type: 'dialogue',
        speaker: 'Rina',
        text: '(berbicara ke kelas, lalu mengedipkan mata ke kamu) "Dan untuk bagian teknis yang lebih detail, rekan saya yang ahli risetnya akan menjelaskan..."',
        sprite: 'assets/img/rina_character.png',
        speakerAvatar: 'assets/img/rina_character.png',
        emotion: 'happy',
        next: 'pres_009_B',
      },
      {
        id: 'pres_009_B',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Rina mengopernya kembali padamu. Kini kamu sudah siap. Kamu mengambil alih dengan percaya diri — menyampaikan data riset yang kamu kuasai.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'pres_010_B',
      },
      {
        id: 'pres_010_B',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Mengetahui kapan harus minta bantuan bukanlah kelemahan — itu justru kecerdasan tim. Kamu dan Rina saling mendukung dengan sempurna hari ini.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'checkpoint_presentasi',
      },

      // ===== PATH C — Asertif: Pegang Catatan =====
      {
        id: 'pres_006_C',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu mengangkat catatanmu sedikit — isyarat bahwa kamu akan membaca dari sini. Guru mengangguk memahami.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'pres_007_C',
      },
      {
        id: 'pres_007_C',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu memegang catatan dengan erat. Membaca poin demi poin dengan jelas dan sistematis. Suaramu — dalam isyarat — kuat dan teratur.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'pres_008_C',
      },
      {
        id: 'pres_008_C',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Mungkin tidak semulus yang kamu bayangkan, tapi kamu melakukannya. Setiap kata yang kamu sampaikan adalah buah dari kerja keras seminggu ini.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'pres_009_C',
      },
      {
        id: 'pres_009_C',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Di akhir sesi, guru tersenyum lebar. "Terima kasih atas penyampaian yang jelas dan terstruktur." Ada tepuk tangan dari kelas. Kamu menghela napas lega.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'checkpoint_presentasi',
      },

      // ===== PATH D — Menarik Diri: Membeku =====
      {
        id: 'pres_006_D',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu berdiri diam. Detik terasa seperti menit. Dua puluh pasang mata menunggumu. Kepalamu kosong seperti kertas putih.',
        sprite: 'assets/img/mc_girl_sad.png',
        speakerAvatar: 'assets/img/mc_girl_sad.png',
        emotion: 'sad',
        next: 'pres_007_D',
      },
      {
        id: 'pres_007_D',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Tiba-tiba Rina bergerak ke sampingmu dan mulai berbicara, mengisi kekosongan. Dika ikut membantu dari sisi lain. Mereka menopangmu tanpa diminta.',
        sprite: 'assets/img/rina_character.png',
        speakerAvatar: 'assets/img/rina_character.png',
        emotion: 'happy',
        next: 'pres_008_D',
      },
      {
        id: 'pres_008_D',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Perlahan, kamu ikut bergabung — menambahkan beberapa poin kecil di akhir. Kamu tidak tampil sempurna hari ini. Tapi kamu tidak sendirian.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'pres_009_D',
      },
      {
        id: 'pres_009_D',
        type: 'choice',
        prompt: 'Setelah presentasi selesai, perasaan apa yang paling kuat kamu rasakan?',
        sprite: 'assets/img/mc_girl_sad.png',
        choices: [
          {
            id: 'ch_presD_gratitude',
            emoji: '🙏', label: 'Syukur — punya teman yang baik',
            emotionLabel: 'Empati',
            category: 'empati',
            accent: '#FD79A8',
            next: 'pres_010_DA',
          },
          {
            id: 'ch_presD_resolve',
            emoji: '💪', label: 'Tekad untuk lebih siap lain kali',
            emotionLabel: 'Proaktif',
            category: 'proaktif_bertanya',
            accent: '#55EFC4',
            next: 'pres_010_DB',
          },
        ],
      },
      {
        id: 'pres_010_DA',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu menatap Rina dan Dika — dan mengangguk pelan, dengan sungguh-sungguh. Mereka tahu apa artinya itu. Persahabatan tidak selalu tentang sempurna, tapi tentang hadir.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'checkpoint_presentasi',
      },
      {
        id: 'pres_010_DB',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu membuka buku catatan dan menulis: "Lain kali, latihan lebih banyak. Tapi hari ini... aku tidak menyerah." Itu permulaan yang baik.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'checkpoint_presentasi',
      },

      // ===== CHECKPOINT & EPILOG =====
      {
        id: 'checkpoint_presentasi',
        type: 'checkpoint',
        next: 'pres_epilog_1',
      },
      {
        id: 'pres_epilog_1',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kamu duduk kembali di bangkumu. Tangan masih sedikit gemetar, tapi hatimu lebih ringan. Kamu baru saja melakukan sesuatu yang sangat berani.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'pres_epilog_2',
      },
      {
        id: 'pres_epilog_2',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Kecemasan itu nyata. Kebeku itu nyata. Tapi kamu tetap ada di ruang itu — dan itu bukan hal kecil. Itu adalah keberanian yang sesungguhnya.',
        sprite: 'assets/img/mc_girl_calm.png',
        speakerAvatar: 'assets/img/mc_girl_calm.png',
        emotion: 'calm',
        next: 'pres_epilog_3',
      },
      {
        id: 'pres_epilog_3',
        type: 'dialogue',
        speaker: 'Narator',
        text: 'Rina mengirimkan pesan di HP: "Kamu hebat hari ini. Seriously. 💜" Kamu tersenyum — pelan, tapi tulus.',
        sprite: 'assets/img/mc_girl_happy.png',
        speakerAvatar: 'assets/img/mc_girl_happy.png',
        emotion: 'happy',
        next: 'presentasi_ending',
      },
      {
        id: 'presentasi_ending',
        type: 'ending',
      },
    ],
  },
};

// ============================================================
// NODE LOOKUP MAP (built at runtime)
// ============================================================
let nodeMap = {};

function buildNodeMap(scenario) {
  nodeMap = {};
  scenario.nodes.forEach(n => { nodeMap[n.id] = n; });
}

// ============================================================
// SCREEN MANAGEMENT
// ============================================================
function showScreen(screenId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    if (screenId === 'landing-page') {
      initParticles();
      updateScenarioCards();
    }
  }
}

// ============================================================
// UPDATE SCENARIO CARDS (unlock based on completion)
// ============================================================
function updateScenarioCards() {
  const completed = gameState.completedScenarios;

  // Skenario 2 — unlock if skenario 1 selesai
  const card2 = document.getElementById('scenario-card-2');
  const lockOverlay2 = document.getElementById('lock-overlay-2');
  if (card2 && lockOverlay2) {
    if (completed.includes('kantin')) {
      card2.classList.remove('scenario-locked');
      card2.onclick = () => startScenario('koridor');
      lockOverlay2.style.display = 'none';
    }
  }

  // Skenario 3 — unlock if skenario 1 atau 2 selesai
  const card3 = document.getElementById('scenario-card-3');
  const lockOverlay3 = document.getElementById('lock-overlay-3');
  if (card3 && lockOverlay3) {
    if (completed.includes('kantin') || completed.includes('koridor')) {
      card3.classList.remove('scenario-locked');
      card3.onclick = () => startScenario('presentasi');
      lockOverlay3.style.display = 'none';
    }
  }
}

// ============================================================
// PARTICLES SYSTEM
// ============================================================
function initParticles() {
  const container = document.getElementById('particles');
  if (!container || container.dataset.initialized) return;
  container.dataset.initialized = 'true';

  const colors = ['#6C63FF', '#FFD93D', '#55EFC4', '#FD79A8', '#74B9FF', '#FDCB6E'];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 3;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 20 + 15}s;
      animation-delay: ${Math.random() * -20}s;
      opacity: ${Math.random() * 0.5 + 0.2};
    `;
    container.appendChild(p);
  }
}

// ============================================================
// SCROLL HELPER
// ============================================================
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// CHARACTER CREATION
// ============================================================
function goToStep(step) {
  if (step === 2) {
    const name = document.getElementById('player-name-input').value.trim();
    if (!name) {
      document.getElementById('player-name-input').focus();
      shakeElement(document.getElementById('player-name-input'));
      return;
    }
    gameState.playerName = name;
  }

  // Update step dots
  document.querySelectorAll('.step-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i < step);
  });

  // Hide all steps, show current
  document.querySelectorAll('.creation-step').forEach((s, i) => {
    s.classList.toggle('active', i + 1 === step);
  });
}

function shakeElement(el) {
  el.style.animation = 'none';
  el.getBoundingClientRect(); // reflow
  el.style.animation = 'shake 0.4s ease';
  el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
}

function selectAvatar(el, avatarId) {
  document.querySelectorAll('.avatar-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  gameState.selectedAvatar = avatarId;
}

function selectTheme(el, themeId) {
  document.querySelectorAll('.theme-option').forEach(o => o.classList.remove('active'));
  el.classList.add('active');
  gameState.selectedTheme = themeId;
  applyTheme(themeId);
}

function applyTheme(themeId) {
  const theme = THEMES[themeId] || THEMES.purple;
  document.documentElement.style.setProperty('--theme-primary', theme.primary);
  document.documentElement.style.setProperty('--theme-secondary', theme.secondary);
}

function finishCreation() {
  applyTheme(gameState.selectedTheme);
  showWelcomeAnimation();
}

function showWelcomeAnimation() {
  const overlay = document.createElement('div');
  overlay.id = 'welcome-overlay';
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 9999;
    background: linear-gradient(135deg, var(--theme-primary), var(--theme-secondary));
    display: flex; align-items: center; justify-content: center;
    flex-direction: column; gap: 16px;
    animation: fadeInOut 2s ease-in-out forwards;
  `;
  overlay.innerHTML = `
    <div style="font-size: 4rem; animation: bounce-in 0.6s ease-out;">🌟</div>
    <p style="font-family: 'Fredoka One', cursive; font-size: 2rem; color: #fff; text-align:center;">
      Halo, ${escapeHtml(gameState.playerName)}!
    </p>
    <p style="color: rgba(255,255,255,0.85); font-size: 1.1rem; font-weight: 700; text-align:center;">
      Siap memulai petualanganmu?
    </p>
  `;
  document.body.appendChild(overlay);

  const style = document.createElement('style');
  style.id = 'welcome-anim-style';
  style.textContent = `
    @keyframes fadeInOut {
      0% { opacity: 0; transform: scale(0.95); }
      20% { opacity: 1; transform: scale(1); }
      80% { opacity: 1; transform: scale(1); }
      100% { opacity: 0; transform: scale(1.02); }
    }
    @keyframes bounce-in {
      0% { transform: scale(0); }
      60% { transform: scale(1.3); }
      100% { transform: scale(1); }
    }
  `;
  document.head.appendChild(style);

  setTimeout(() => {
    overlay.remove();
    document.getElementById('welcome-anim-style')?.remove();
    showScreen('landing-page');
    initParticles();
  }, 2000);
}

// ============================================================
// ESCAPE HTML — SECURITY FIX
// ============================================================
function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ============================================================
// GAME FLOW
// ============================================================
function startScenario(scenarioKey) {
  const scenario = SCENARIOS[scenarioKey];
  if (!scenario) return;

  gameState.currentScenarioId = scenarioKey;
  gameState.currentNodeIndex = 0;
  gameState.emotionHistory = [];
  Object.keys(gameState.emotionWeights).forEach(k => gameState.emotionWeights[k] = 0);
  gameState.choicesMade = [];
  gameState.sessionStart = Date.now();
  gameState.lastNodeTime = Date.now();

  buildNodeMap(scenario);

  // Setup game screen
  document.getElementById('hud-title').textContent = scenario.hudTitle;
  changeBackground(scenario.bgImage);

  // Setup progress dots
  const storyNodes = scenario.nodes.filter(n => n.type !== 'checkpoint' && n.type !== 'ending');
  setupProgressDots(storyNodes.length);

  showScreen('game-screen');

  // Start at first node
  playNode(scenario.nodes[0]);
}

function changeBackground(imgSrc) {
  const bgImg = document.getElementById('game-bg-img');
  bgImg.style.opacity = '0';
  setTimeout(() => {
    bgImg.src = imgSrc;
    bgImg.style.opacity = '1';
    bgImg.style.transition = 'opacity 0.8s ease';
  }, 300);
}

function setupProgressDots(count) {
  const container = document.getElementById('progress-dots');
  container.innerHTML = '';
  const displayCount = Math.min(count, 10);
  for (let i = 0; i < displayCount; i++) {
    const dot = document.createElement('span');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Scene ${i + 1} dari ${displayCount}`);
    container.appendChild(dot);
  }
  const label = document.getElementById('progress-label');
  if (label) label.textContent = `Scene 1/${displayCount}`;
}

function updateProgressDots(activeIndex) {
  const dots = document.querySelectorAll('#progress-dots .dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === activeIndex);
    dot.classList.toggle('completed', i < activeIndex);
  });
  const label = document.getElementById('progress-label');
  if (label && dots.length > 0) {
    label.textContent = `Scene ${Math.min(activeIndex + 1, dots.length)}/${dots.length}`;
  }
}

// ============================================================
// NODE PLAYBACK
// ============================================================
let currentNode = null;
let typewriterTimer = null;

function playNode(node) {
  if (!node) return;
  currentNode = node;

  hideChoices();
  document.getElementById('emotion-flash').style.opacity = '0';

  switch (node.type) {
    case 'dialogue':
      playDialogueNode(node);
      break;
    case 'choice':
      playChoiceNode(node);
      break;
    case 'checkpoint':
      handleCheckpoint(node);
      break;
    case 'ending':
      triggerEnding();
      break;
    default:
      console.warn('Unknown node type:', node.type);
  }
}

function playDialogueNode(node) {
  // Update background character sprite with fade
  if (node.sprite) {
    const sprite = document.getElementById('main-sprite');
    sprite.style.opacity = '0';
    sprite.style.transition = 'opacity 0.3s ease';
    setTimeout(() => {
      sprite.src = node.sprite;
      sprite.style.opacity = '1';
    }, 200);
  }

  // Update speaker info
  const speakerName = document.getElementById('speaker-name');
  const speakerAvatar = document.getElementById('speaker-avatar');
  const emotionRing = document.getElementById('emotion-ring');

  if (node.speaker) {
    speakerName.textContent = node.speaker;
    if (node.speakerAvatar) {
      speakerAvatar.src = node.speakerAvatar;
      speakerAvatar.style.display = 'block';
    } else {
      speakerAvatar.style.display = 'none';
    }
  } else {
    speakerName.textContent = 'Narator';
    speakerAvatar.style.display = 'none';
  }

  // Emotion ring color
  const emotionColors = {
    confused: '#FDCB6E',
    sad: '#74B9FF',
    happy: '#FFD93D',
    anger: '#FF6B6B',
    calm: '#55EFC4',
    neutral: '#B2BEC3',
    brave: '#55EFC4',
  };
  emotionRing.style.borderColor = emotionColors[node.emotion] || '#6C63FF';

  // Apply ambient color
  applyAmbientColor(node.emotion);

  // Show dialogue box, hide choices
  document.getElementById('dialogue-box').style.display = '';
  document.getElementById('choices-container').style.display = 'none';
  document.getElementById('next-dialogue-btn').style.display = 'none';
  document.getElementById('skip-btn').style.display = 'inline-flex';

  // Typewriter effect
  typewriterEffect(node.text, () => {
    document.getElementById('next-dialogue-btn').style.display = 'inline-flex';
    document.getElementById('skip-btn').style.display = 'none';

    if (gameState.autoAdvance) {
      setTimeout(() => advanceStory(), 2500);
    }
  });

  // Update progress dots
  const allNodes = SCENARIOS[gameState.currentScenarioId]?.nodes || [];
  const dialogueNodes = allNodes.filter(n => n.type !== 'checkpoint' && n.type !== 'ending');
  const idx = dialogueNodes.findIndex(n => n.id === node.id);
  if (idx >= 0) updateProgressDots(idx);
}

function playChoiceNode(node) {
  // Update sprite
  if (node.sprite) {
    const sprite = document.getElementById('main-sprite');
    sprite.style.opacity = '0';
    setTimeout(() => {
      sprite.src = node.sprite;
      sprite.style.opacity = '1';
      sprite.style.transition = 'opacity 0.3s ease';
    }, 150);
  }

  // Hide dialogue, show choices
  document.getElementById('dialogue-box').style.display = 'none';
  document.getElementById('choices-container').style.display = 'block';

  const grid = document.getElementById('choices-grid');
  grid.innerHTML = '';

  document.getElementById('choices-prompt').textContent = node.prompt || 'Apa yang ingin kamu lakukan?';

  node.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.style.setProperty('--accent', choice.accent);
    btn.dataset.choiceId = choice.id;
    btn.dataset.emotion = choice.category;
    btn.setAttribute('aria-label', `Pilihan: ${choice.label}. Emosi: ${choice.emotionLabel}`);
    btn.style.animationDelay = `${(i + 1) * 0.1}s`;

    btn.innerHTML = `
      <div class="choice-icon-wrap">
        <span class="choice-emoji">${choice.emoji}</span>
      </div>
      <span class="choice-label">${choice.label}</span>
      <span class="choice-emotion-tag">${choice.emotionLabel}</span>
    `;

    btn.addEventListener('mouseenter', (e) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--x', `${e.clientX - rect.left}px`);
      btn.style.setProperty('--y', `${e.clientY - rect.top}px`);
    });

    btn.addEventListener('click', () => {
      handleChoice(choice, btn);
    });

    grid.appendChild(btn);
  });
}

function handleChoice(choice, btn) {
  // Record emotion
  gameState.emotionHistory.push({
    nodeId: currentNode.id,
    choiceId: choice.id,
    category: choice.category,
    timestamp: Date.now(),
    responseTime: Date.now() - (gameState.lastNodeTime || Date.now()),
  });
  gameState.emotionWeights[choice.category] = (gameState.emotionWeights[choice.category] || 0) + 1;
  gameState.choicesMade.push(choice);
  gameState.lastNodeTime = Date.now();

  // Visual feedback
  btn.classList.add('selected');
  showEmotionFeedback(choice.category, choice.accent);

  // Disable all buttons
  document.querySelectorAll('.choice-btn').forEach(b => {
    b.disabled = true;
    b.style.opacity = b === btn ? '1' : '0.35';
    b.style.pointerEvents = 'none';
  });

  // Navigate to next node after delay
  setTimeout(() => {
    const nextNode = nodeMap[choice.next];
    if (nextNode) {
      playNode(nextNode);
    } else {
      console.warn('Next node not found:', choice.next);
    }
  }, 900);
}

function advanceStory() {
  if (!currentNode) return;
  if (gameState.isTyping) {
    skipTypewriter();
    return;
  }

  const nextId = currentNode.next;
  if (!nextId) return;

  const nextNode = nodeMap[nextId];
  if (nextNode) {
    gameState.lastNodeTime = Date.now();
    playNode(nextNode);
  } else {
    console.warn('Next node not found:', nextId);
  }
}

// ============================================================
// TYPEWRITER EFFECT
// ============================================================
function typewriterEffect(text, onComplete) {
  const el = document.getElementById('dialogue-content');
  el.textContent = '';
  gameState.isTyping = true;

  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }

  let i = 0;
  const speed = 30;

  typewriterTimer = setInterval(() => {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
    } else {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
      gameState.isTyping = false;
      if (onComplete) onComplete();
    }
  }, speed);
}

function skipTypewriter() {
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }
  const el = document.getElementById('dialogue-content');
  if (currentNode && currentNode.text) {
    el.textContent = currentNode.text;
  }
  gameState.isTyping = false;

  document.getElementById('next-dialogue-btn').style.display = 'inline-flex';
  document.getElementById('skip-btn').style.display = 'none';
}

// ============================================================
// EMOTION FEEDBACK
// ============================================================
function showEmotionFeedback(category, color) {
  const flash = document.getElementById('emotion-flash');
  flash.style.background = `radial-gradient(circle at center, ${color}44 0%, transparent 70%)`;
  flash.style.opacity = '1';
  flash.style.animation = 'emotion-flash 1.2s ease-out forwards';

  setTimeout(() => {
    flash.style.opacity = '0';
    flash.style.animation = '';
  }, 1200);

  document.getElementById('ambient-overlay').style.backgroundColor = color + '33';
}

function applyAmbientColor(emotion) {
  const ambientColors = {
    confused: '#FDCB6E22',
    sad: '#74B9FF22',
    happy: '#FFD93D22',
    anger: '#FF6B6B33',
    calm: '#55EFC422',
    neutral: '#B2BEC311',
    brave: '#55EFC422',
  };
  const overlay = document.getElementById('ambient-overlay');
  if (overlay) {
    overlay.style.backgroundColor = ambientColors[emotion] || 'transparent';
  }
}

// ============================================================
// CHECKPOINT LOGIC
// ============================================================
function handleCheckpoint(node) {
  // Calculate dominant emotion
  const weights = gameState.emotionWeights;
  let dominant = 'ragu_observasi';
  let maxVal = 0;

  Object.entries(weights).forEach(([key, val]) => {
    if (val > maxVal) {
      maxVal = val;
      dominant = key;
    }
  });

  // If all zero, default to ragu_observasi
  if (maxVal === 0) dominant = 'ragu_observasi';
  gameState.dominantEmotion = dominant;

  // Show checkpoint animation
  const flash = document.getElementById('emotion-flash');
  const config = EMOTION_CONFIG[dominant];
  flash.style.background = `radial-gradient(circle at center, ${config.color}33 0%, transparent 70%)`;
  flash.style.opacity = '1';

  // Show a brief checkpoint toast
  showToast(`Emosi terdeteksi: ${config.emoji} ${config.label}`, config.color);

  setTimeout(() => {
    flash.style.opacity = '0';
    const nextNode = nodeMap[node.next];
    if (nextNode) playNode(nextNode);
  }, 2000);
}

// ============================================================
// TOAST NOTIFICATION
// ============================================================
function showToast(message, color = '#6C63FF') {
  const existing = document.getElementById('game-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'game-toast';
  toast.style.cssText = `
    position: fixed;
    top: 80px;
    left: 50%;
    transform: translateX(-50%) translateY(-20px);
    background: rgba(15,15,35,0.95);
    border: 2px solid ${color};
    border-radius: 50px;
    padding: 12px 24px;
    color: #fff;
    font-family: 'Nunito', sans-serif;
    font-weight: 800;
    font-size: 0.95rem;
    z-index: 200;
    box-shadow: 0 8px 32px ${color}44;
    transition: all 0.4s cubic-bezier(0.34,1.56,0.64,1);
    white-space: nowrap;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(-50%) translateY(0)';
    toast.style.opacity = '1';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(-10px)';
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// ============================================================
// ENDING / REFLECTION
// ============================================================
function triggerEnding() {
  const dominant = gameState.dominantEmotion || 'ragu_observasi';
  const config = EMOTION_CONFIG[dominant] || EMOTION_CONFIG.ragu_observasi;

  // Save completed scenario
  const scenarioId = gameState.currentScenarioId;
  if (scenarioId && !gameState.completedScenarios.includes(scenarioId)) {
    gameState.completedScenarios.push(scenarioId);
    try {
      localStorage.setItem('ina_completed', JSON.stringify(gameState.completedScenarios));
    } catch(e) { /* silently fail */ }
  }

  // Calculate session duration
  const duration = Math.round((Date.now() - gameState.sessionStart) / 1000);
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;
  const durationText = minutes > 0 ? `${minutes} mnt ${seconds} dtk` : `${seconds} detik`;

  // Populate reflection screen
  document.getElementById('emotion-emoji-result').textContent = config.emoji;
  document.getElementById('emotion-label-result').textContent = config.label;
  document.getElementById('insight-text').textContent = config.insight;
  document.getElementById('tip-text').textContent = config.tip;

  // Session stats
  const statsEl = document.getElementById('session-stats');
  if (statsEl) {
    statsEl.innerHTML = `
      <div class="stat-item"><span class="stat-val">${gameState.choicesMade.length}</span><span class="stat-lbl">Pilihan Dibuat</span></div>
      <div class="stat-item"><span class="stat-val">${durationText}</span><span class="stat-lbl">Durasi Bermain</span></div>
      <div class="stat-item"><span class="stat-val">${gameState.completedScenarios.length}</span><span class="stat-lbl">Skenario Selesai</span></div>
    `;
  }

  // Update emotion badge
  const badge = document.getElementById('emotion-badge-lg');
  badge.style.background = `${config.color}22`;
  badge.style.borderColor = `${config.color}66`;

  // Show emotion breakdown
  renderEmotionBreakdown();

  setTimeout(() => {
    showScreen('reflection-screen');
  }, 600);
}

function renderEmotionBreakdown() {
  const container = document.getElementById('emotion-breakdown');
  if (!container) return;

  const weights = gameState.emotionWeights;
  const total = Object.values(weights).reduce((a, b) => a + b, 0) || 1;

  const sorted = Object.entries(weights)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  if (sorted.length === 0) {
    container.innerHTML = '<p style="color:var(--text-secondary);font-size:0.9rem;text-align:center;">Tidak ada pilihan yang dibuat.</p>';
    return;
  }

  container.innerHTML = sorted.map(([key, val]) => {
    const cfg = EMOTION_CONFIG[key];
    if (!cfg) return '';
    const pct = Math.round((val / total) * 100);
    return `
      <div class="breakdown-row">
        <span class="breakdown-label">${cfg.emoji} ${cfg.label}</span>
        <div class="breakdown-track">
          <div class="breakdown-fill" style="width:${pct}%; background:${cfg.color};"></div>
        </div>
        <span class="breakdown-pct">${pct}%</span>
      </div>
    `;
  }).join('');
}

function replayScenario() {
  if (gameState.currentScenarioId) {
    startScenario(gameState.currentScenarioId);
  }
}

function shareToTeacher() {
  const dominant = gameState.dominantEmotion || 'ragu_observasi';
  const config = EMOTION_CONFIG[dominant];
  const duration = Math.round((Date.now() - gameState.sessionStart) / 60000);
  const scenarioTitles = {
    kantin: 'Jam Istirahat di Kantin',
    koridor: 'Pertengkaran dengan Sahabat',
    presentasi: 'Presentasi di Depan Kelas',
  };

  const msg = `✅ Data sesi berhasil dikirim ke guru!\n\nSkenario: ${scenarioTitles[gameState.currentScenarioId] || '-'}\nEmosi dominan: ${config?.emoji} ${config?.label || dominant}\nJumlah pilihan: ${gameState.choicesMade.length}\nDurasi: ± ${duration} menit\n\nCatatan: Data dikirim secara anonim untuk menjaga privasi.`;
  alert(msg);
}

// ============================================================
// UI HELPERS
// ============================================================
function hideChoices() {
  document.getElementById('choices-container').style.display = 'none';
}

function toggleBisindo() {
  const panel = document.getElementById('bisindo-panel');
  gameState.bisindoVisible = !gameState.bisindoVisible;
  panel.hidden = !gameState.bisindoVisible;
}

function toggleSettings() {
  const panel = document.getElementById('settings-panel');
  gameState.settingsVisible = !gameState.settingsVisible;
  panel.hidden = !gameState.settingsVisible;
}

function changeTextSize(size) {
  const map = { normal: '1.05rem', large: '1.25rem', xlarge: '1.45rem' };
  document.getElementById('dialogue-content').style.fontSize = map[size] || map.normal;
}

function toggleAutoAdvance(enabled) {
  gameState.autoAdvance = enabled;
}

function exportReport() {
  alert('📄 Laporan PDF sedang disiapkan...\n\nFitur ini membutuhkan koneksi ke server backend.\nData telah disiapkan untuk ekspor.');
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  applyTheme('purple');
  updateScenarioCards();

  // Inject global CSS for animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-8px); }
      40% { transform: translateX(8px); }
      60% { transform: translateX(-5px); }
      80% { transform: translateX(5px); }
    }
    @keyframes emotion-flash {
      0% { transform: scale(1); opacity: 1; }
      100% { transform: scale(1.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    const gameScreen = document.getElementById('game-screen');
    if (!gameScreen || !gameScreen.classList.contains('active')) return;

    if (e.key === 'Enter' || e.key === ' ') {
      // Only advance if dialogue is showing (not choices)
      const choicesVisible = document.getElementById('choices-container').style.display !== 'none';
      if (!choicesVisible) {
        e.preventDefault();
        advanceStory();
      }
    }
    if (e.key === 'Escape') {
      toggleSettings();
    }
  });

  // Nav teacher link
  const teacherLink = document.getElementById('nav-teacher');
  if (teacherLink) {
    teacherLink.addEventListener('click', (e) => {
      e.preventDefault();
      showScreen('teacher-dashboard');
    });
  }

  // Enter key on name input
  const nameInput = document.getElementById('player-name-input');
  if (nameInput) {
    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') goToStep(2);
    });
  }
});
