# INA-C: Interactive Narrative Application - Core
## Blueprint Pengembangan Website Visual Novel Game
**Versi:** 2.0.0 — Web-First Edition  
**Target:** Remaja Tunarungu | Platform: Browser (Desktop & Mobile)  
**Stack:** HTML5 + CSS3 + Vanilla JS / React + FastAPI + Firebase

---

## DAFTAR ISI

1. [Visi & Filosofi Desain](#1-visi--filosofi-desain)
2. [Arsitektur Website](#2-arsitektur-website)
3. [Desain UI/UX — Visual Language](#3-desain-uiux--visual-language)
4. [Struktur Halaman & Navigasi](#4-struktur-halaman--navigasi)
5. [Engine Naratif — Cara Kerja Game](#5-engine-naratif--cara-kerja-game)
6. [Komponen UI Game](#6-komponen-ui-game)
7. [Skenario & Konten Naratif Lengkap](#7-skenario--konten-naratif-lengkap)
8. [Sistem Emosi & Adaptive AI](#8-sistem-emosi--adaptive-ai)
9. [Database Schema (Firestore)](#9-database-schema-firestore)
10. [API Endpoints (FastAPI)](#10-api-endpoints-fastapi)
11. [Teacher Dashboard](#11-teacher-dashboard)
12. [Aksesibilitas & Inklusi](#12-aksesibilitas--inklusi)
13. [Animasi & Sound Design](#13-animasi--sound-design)
14. [Implementasi Kode Lengkap](#14-implementasi-kode-lengkap)
15. [Deployment & DevOps](#15-deployment--devops)
16. [Testing & QA](#16-testing--qa)

---

## 1. VISI & FILOSOFI DESAIN

### 1.1 Pernyataan Misi
INA-C bukan sekadar aplikasi edukasi — ini adalah **ruang aman digital** di mana remaja tunarungu dapat menjelajahi emosi tanpa takut dihakimi. Setiap pilihan mengajarkan, bukan menghukum.

### 1.2 Prinsip Desain Inti

| Prinsip | Implementasi |
|---|---|
| **Visual-First** | Semua informasi disampaikan via gambar, ikon, dan animasi — bukan teks panjang |
| **Zero Judgment** | Tidak ada "salah" atau "benar" — setiap pilihan membuka jalur cerita baru |
| **Emotionally Safe** | Tidak ada timer, tidak ada skor, tidak ada notifikasi kegagalan |
| **Culturally Rooted** | Setting cerita: sekolah Indonesia, nama karakter Indonesia, situasi lokal |
| **Deaf-Centered** | Bahasa Isyarat Indonesia (BISINDO) terintegrasi dalam setiap scene penting |

### 1.3 Target Pengguna

**Primer:** Siswa SLB-B dan kelas inklusi, usia 13–18 tahun, kemampuan membaca dasar  
**Sekunder:** Guru pendamping khusus, orang tua, terapis wicara  
**Tersier:** Peneliti pendidikan inklusif

### 1.4 Perbedaan dari Visual Novel Konvensional

```
Visual Novel Biasa          INA-C
─────────────────          ─────────────────────────────
Teks panjang          →    Teks pendek + ikon emosi
BGM audio             →    Visual rhythm (animasi pulse)
Pilihan kata          →    Pilihan ikon + ekspresi wajah
Skor/ending           →    Refleksi emosi + insight
Karakter generik      →    Karakter Indonesia kontekstual
```

---

## 2. ARSITEKTUR WEBSITE

### 2.1 Diagram Arsitektur Sistem

```
┌─────────────────────────────────────────────────────────┐
│                    BROWSER (Client)                      │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │  Game Shell │  │  Story Engine│  │  Asset Loader │  │
│  │  (HTML/CSS) │  │  (JS Module) │  │  (Lazy Load)  │  │
│  └──────┬──────┘  └──────┬───────┘  └───────┬───────┘  │
│         └────────────────┼──────────────────┘           │
│                    ┌─────┴─────┐                        │
│                    │ State Mgr │                        │
│                    │ (Redux/Zustand) │                  │
│                    └─────┬─────┘                        │
└──────────────────────────┼──────────────────────────────┘
                           │ HTTPS/WebSocket
┌──────────────────────────┼──────────────────────────────┐
│              BACKEND (FastAPI + Python)                  │
│  ┌─────────────┐  ┌──────┴───────┐  ┌───────────────┐  │
│  │  Auth API   │  │  Story Router│  │  AI Engine    │  │
│  │  /auth/*    │  │  /story/*    │  │  /ai/adapt    │  │
│  └──────┬──────┘  └──────┬───────┘  └───────┬───────┘  │
│         └────────────────┼──────────────────┘           │
│                    ┌─────┴─────┐                        │
│                    │ Firebase  │                        │
│                    │ Firestore │                        │
│                    └───────────┘                        │
└─────────────────────────────────────────────────────────┘
                           │
┌──────────────────────────┼──────────────────────────────┐
│           TEACHER DASHBOARD (Streamlit)                  │
│  ┌─────────────┐  ┌──────┴───────┐  ┌───────────────┐  │
│  │  Heatmap    │  │  Timeline    │  │  Export PDF   │  │
│  │  Emosi      │  │  Interaksi   │  │  Laporan      │  │
│  └─────────────┘  └──────────────┘  └───────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### 2.2 Tech Stack Lengkap

#### Frontend
```yaml
Core:
  - HTML5 (semantic, ARIA compliant)
  - CSS3 (Custom Properties, Grid, Flexbox, Animations)
  - JavaScript ES2022+ (Modules, async/await)

Framework Options:
  Option A (Lightweight): Vanilla JS + Alpine.js
  Option B (Scalable): React 18 + Zustand + Framer Motion

Asset Pipeline:
  - Vite (bundler)
  - WebP images (dengan PNG fallback)
  - GSAP (animasi karakter)
  - Howler.js (audio visual feedback — vibrasi visual)

Fonts:
  - Nunito (body — bulat, ramah, mudah dibaca)
  - Fredoka One (heading — playful, tidak intimidatif)
  - Noto Sans (fallback unicode)
```

#### Backend
```yaml
Framework: FastAPI 0.110+
Language: Python 3.11+
ORM: None (direct Firestore SDK)
Auth: Firebase Auth (anonymous + Google OAuth)
AI: 
  - Custom weighted scoring (lokal, tanpa API eksternal)
  - Opsional: Gemini API untuk adaptive story generation
Deployment: Google Cloud Run
```

#### Database
```yaml
Primary: Firebase Firestore (NoSQL)
Cache: Redis (session data, story state)
Media: Firebase Storage (gambar, animasi)
Analytics: BigQuery (export untuk riset)
```

---

## 3. DESAIN UI/UX — VISUAL LANGUAGE

### 3.1 Color System

```css
:root {
  /* === BRAND COLORS === */
  --color-primary: #6C63FF;        /* Ungu hangat — kepercayaan, kreativitas */
  --color-primary-light: #A29BFE;  /* Ungu muda — hover state */
  --color-primary-dark: #4C46B2;   /* Ungu tua — active state */

  /* === EMOTION PALETTE === */
  --emotion-joy: #FFD93D;          /* Kuning cerah — kebahagiaan */
  --emotion-sad: #74B9FF;          /* Biru muda — kesedihan */
  --emotion-anger: #FF6B6B;        /* Merah karang — kemarahan */
  --emotion-fear: #A29BFE;         /* Lavender — ketakutan */
  --emotion-surprise: #FD79A8;     /* Pink — kejutan */
  --emotion-neutral: #B2BEC3;      /* Abu — netral */
  --emotion-calm: #55EFC4;         /* Hijau mint — tenang */
  --emotion-confused: #FDCB6E;     /* Oranye muda — bingung */

  /* === BACKGROUNDS === */
  --bg-game: #1A1A2E;              /* Navy gelap — immersive */
  --bg-dialogue: rgba(15, 15, 35, 0.92);  /* Transparan gelap */
  --bg-choice: rgba(108, 99, 255, 0.15);  /* Ungu transparan */
  --bg-ui: #16213E;                /* Panel UI */

  /* === TEXT === */
  --text-primary: #EAEAEA;         /* Hampir putih */
  --text-secondary: #B2BEC3;       /* Abu terang */
  --text-accent: #A29BFE;          /* Lavender */

  /* === SPECIAL EFFECTS === */
  --glow-primary: 0 0 20px rgba(108, 99, 255, 0.4);
  --glow-emotion: 0 0 30px rgba(255, 217, 61, 0.3);
  --shadow-card: 0 8px 32px rgba(0, 0, 0, 0.3);
  --border-radius-card: 16px;
  --border-radius-button: 50px;    /* Pill shape — lebih ramah */
}
```

### 3.2 Typography System

```css
/* Heading — Fredoka One */
.heading-xl { font-size: clamp(2rem, 5vw, 4rem); font-weight: 700; line-height: 1.1; }
.heading-lg { font-size: clamp(1.5rem, 4vw, 2.5rem); font-weight: 700; }
.heading-md { font-size: clamp(1.2rem, 3vw, 1.8rem); font-weight: 600; }

/* Body — Nunito */
.body-lg { font-size: clamp(1rem, 2.5vw, 1.25rem); line-height: 1.7; }
.body-md { font-size: clamp(0.9rem, 2vw, 1.1rem); line-height: 1.6; }

/* Game Dialogue — spesifik */
.dialogue-text {
  font-family: 'Nunito', sans-serif;
  font-size: clamp(1rem, 2.5vw, 1.3rem);
  line-height: 1.8;
  letter-spacing: 0.01em;
  /* Maksimum 50 karakter per baris untuk readability */
  max-width: 50ch;
}
```

### 3.3 Layout Game — Visual Novel Interface

```
┌─────────────────────────────────────────────┐
│           BACKGROUND SCENE (Full)            │
│  [Gambar latar belakang setting cerita]      │
│                                              │
│         [CHARACTER SPRITE CENTER]           │
│              (Animasi idle)                  │
│                                              │
│  ┌─────────────────────────────────────┐    │
│  │ DIALOGUE BOX                         │    │
│  │ ┌──────┐                            │    │
│  │ │Avatar│ "Teks dialog singkat       │    │
│  │ │      │  di sini. Maksimal 2       │    │
│  │ └──────┘  baris saja."              │    │
│  └─────────────────────────────────────┘    │
│                                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐    │
│  │  [Ikon]  │ │  [Ikon]  │ │  [Ikon]  │    │
│  │ Pilihan 1│ │ Pilihan 2│ │ Pilihan 3│    │
│  └──────────┘ └──────────┘ └──────────┘    │
│                                              │
│  [HUD: ●●●○○ Scene Progress]  [🔊] [⚙️]    │
└─────────────────────────────────────────────┘
```

### 3.4 Komponen Choice Button

Setiap tombol pilihan menggunakan sistem **ikon + label pendek** (bukan teks panjang):

```
┌──────────────────────────┐
│   🏃 ikon besar (48px)   │
│                          │
│  "Pergi sendiri"         │  ← Maks 3 kata
│  ──────────────          │
│  [Emosi: Menarik Diri]   │  ← Label emosi (untuk guru)
└──────────────────────────┘
```

---

## 4. STRUKTUR HALAMAN & NAVIGASI

### 4.1 Peta Situs (Sitemap)

```
/ (Landing Page)
├── /play               ← Main game interface
│   ├── /play/intro     ← Character creation
│   ├── /play/scenario/[id]  ← Active scenario
│   └── /play/reflect   ← Post-scenario reflection
├── /scenarios          ← Daftar semua skenario
├── /profile            ← Profil & progres siswa
├── /about              ← Tentang aplikasi (panduan guru)
└── /dashboard          ← Teacher dashboard (protected)
    ├── /dashboard/class/[id]
    ├── /dashboard/student/[id]
    └── /dashboard/export
```

### 4.2 Landing Page — Sections

```markdown
## SECTION 1: Hero
- Animasi karakter berjalan di background scene sekolah
- Tagline besar: "Kenali Perasaanmu"  
- Sub: "Sebuah perjalanan cerita interaktif"
- CTA Button: "▶ Mulai Petualangan"

## SECTION 2: Cara Bermain (3 langkah)
[Ikon cerita] → [Ikon pilihan] → [Ikon refleksi]
"Baca cerita"   "Pilih respon"   "Temukan makna"

## SECTION 3: Preview Skenario
Cards scroll horizontal: 3 skenario tersedia
Setiap card: gambar thumbnail + judul + tag emosi

## SECTION 4: Untuk Guru
Singkat: "Pantau perkembangan siswa secara real-time"
CTA: "Akses Dashboard Guru →"

## SECTION 5: Footer
Logo + kredit + panduan aksesibilitas
```

### 4.3 Character Creation Screen

```markdown
LANGKAH 1: Pilih Nama Panggilan
Input field dengan placeholder "Nama kamu..."
(Tidak ada nama default — mendorong personalisasi)

LANGKAH 2: Pilih Avatar
Grid 6 avatar (3 perempuan, 3 laki-laki, gender neutral)
Setiap avatar memiliki:
- Tampilan karakter sekolah Indonesia
- Variasi warna kulit representatif
- Aksesori opsional (kacamata, jilbab, dll)

LANGKAH 3: Pilih Tema Warna
5 pilihan palet warna untuk personalisasi UI

→ Selesai: Animasi "Halo, [Nama]! Siap memulai?"
```

---

## 5. ENGINE NARATIF — CARA KERJA GAME

### 5.1 Konsep Narrative Graph

Cerita bukan linear — berbentuk **directed acyclic graph (DAG)**:

```
                    [START]
                       │
              [Node: Kantin 001]
              Situasi diperkenalkan
                       │
          ┌────────────┼────────────┐
          ↓            ↓            ↓
    [Withdraw]    [Observe]     [Engage]
    node_w_01     node_o_01     node_e_01
          │            │            │
          ↓            ↓            ↓
    [Reflect]     [Continue]   [Respond]
    node_w_02     node_o_02     node_e_02
          │            │            │
          └────────────┼────────────┘
                       ↓
              [AI CHECKPOINT]
              Engine evaluasi bobot emosi
                       │
               ┌───────┴───────┐
               ↓               ↓
        [Path Empati]    [Path Mandiri]
        (jika engage      (jika withdraw
         dominan)          dominan)
```

### 5.2 Node State Machine

```javascript
// Tipe-tipe Node
const NODE_TYPES = {
  DIALOGUE: 'dialogue',      // Scene dengan teks + visual
  CHOICE: 'choice',          // Scene dengan pilihan
  CHECKPOINT: 'checkpoint',  // AI evaluasi rute selanjutnya
  REFLECTION: 'reflection',  // Post-decision insight
  ENDING: 'ending',          // Akhir skenario
  BISINDO: 'bisindo',        // Scene bahasa isyarat
};

// State Game
const gameState = {
  currentScenarioId: null,
  currentNodeId: null,
  emotionHistory: [],          // [{nodeId, choiceId, category, timestamp}]
  emotionWeights: {            // Akumulasi skor per kategori
    menarik_diri: 0,
    observasi: 0,
    proaktif: 0,
    konfrontatif: 0,
    empati: 0,
  },
  visitedNodes: new Set(),
  sessionStartTime: null,
  adaptivePath: null,          // Ditentukan AI di checkpoint
};
```

### 5.3 Algoritma Adaptive Routing

```python
# backend/ai_engine.py

def calculate_emotion_weights(interaction_logs: list[dict]) -> dict:
    """
    Menghitung bobot emosi dari log interaksi pengguna.
    Menggunakan weighted recency — pilihan terbaru memiliki bobot lebih besar.
    """
    weights = defaultdict(float)
    total = len(interaction_logs)
    
    for i, log in enumerate(interaction_logs):
        # Recency factor: pilihan terbaru = bobot 2x
        recency_factor = 1.0 + (i / total) * 1.0
        # Response time factor: respon cepat = lebih instinktif
        speed_factor = 1.0 if log['response_time_ms'] < 3000 else 0.8
        
        weights[log['emotion_category']] += recency_factor * speed_factor
    
    # Normalisasi ke 0-1
    total_weight = sum(weights.values()) or 1
    return {k: v / total_weight for k, v in weights.items()}


def determine_adaptive_path(weights: dict, checkpoint_rules: dict) -> str:
    """
    Menentukan cabang cerita berdasarkan bobot emosi.
    checkpoint_rules didefinisikan per skenario di JSON.
    """
    dominant_emotion = max(weights, key=weights.get)
    
    for rule in checkpoint_rules['rules']:
        if dominant_emotion in rule['conditions']:
            return rule['target_node']
    
    return checkpoint_rules['default_node']
```

### 5.4 JSON Schema Lengkap — Node

```json
{
  "$schema": "INA-C Node Schema v2.0",
  "scenario_id": "SCN_01_KANTIN",
  "metadata": {
    "title": "Jam Istirahat di Kantin",
    "description": "Skenario tentang perasaan terpinggirkan dalam percakapan kelompok",
    "target_emotions": ["menarik_diri", "empati", "proaktif"],
    "estimated_duration_minutes": 8,
    "difficulty": "beginner",
    "bisindo_available": true
  },
  "nodes": [
    {
      "node_id": "kantin_001",
      "type": "dialogue",
      "is_checkpoint": false,
      "sequence": 1,
      "visuals": {
        "background": {
          "image_url": "assets/bg/kantin_siang.webp",
          "parallax_layers": [
            {"url": "assets/bg/layers/kantin_far.webp", "speed": 0.2},
            {"url": "assets/bg/layers/kantin_mid.webp", "speed": 0.5}
          ],
          "ambient_color": "#FFE082",
          "time_of_day": "day"
        },
        "characters": [
          {
            "id": "mc",
            "sprite_url": "assets/chars/mc/confused_idle.webp",
            "animation": "idle_breathe",
            "position": "center",
            "scale": 1.0,
            "enter_animation": "fade_in_up"
          },
          {
            "id": "friends_group",
            "sprite_url": "assets/chars/group/chatting_blur.webp",
            "position": "right",
            "scale": 0.8,
            "opacity": 0.6
          }
        ],
        "effects": [
          {"type": "noise_overlay", "intensity": 0.1},
          {"type": "vignette", "intensity": 0.3}
        ]
      },
      "dialogue": {
        "speaker_id": null,
        "speaker_label": null,
        "text": "Jam istirahat. Teman-temanmu asyik ngobrol...",
        "text_animation": "typewriter",
        "typewriter_speed_ms": 40,
        "display_duration_ms": null,
        "bisindo_clip_url": null,
        "emotion_context": "confused"
      },
      "audio": {
        "bgm": "assets/audio/bgm/kantin_ambient.mp3",
        "sfx_enter": "assets/audio/sfx/crowd_murmur.mp3",
        "visual_rhythm": {
          "enabled": true,
          "pattern": "slow_pulse",
          "color": "#FFE082"
        }
      },
      "next_node": "kantin_002"
    },
    {
      "node_id": "kantin_002",
      "type": "choice",
      "is_checkpoint": false,
      "sequence": 2,
      "visuals": {
        "background": "inherit",
        "characters": "inherit",
        "overlay_instruction": {
          "text": "Apa yang ingin kamu lakukan?",
          "icon": "assets/icons/question_bubble.svg"
        }
      },
      "dialogue": null,
      "choices": [
        {
          "choice_id": "ch_kantin_withdraw",
          "emotion_category": "menarik_diri",
          "display": {
            "icon_url": "assets/icons/choices/walk_away.svg",
            "icon_size": 56,
            "label": "Pergi sendiri",
            "color_accent": "#74B9FF",
            "hover_animation": "wiggle"
          },
          "weight": 1.0,
          "consequence_preview": null,
          "target_node": "kantin_003_withdraw",
          "telemetry_tags": ["isolation", "avoidance"]
        },
        {
          "choice_id": "ch_kantin_observe",
          "emotion_category": "ragu_observasi",
          "display": {
            "icon_url": "assets/icons/choices/look_around.svg",
            "icon_size": 56,
            "label": "Perhatikan dulu",
            "color_accent": "#FDCB6E",
            "hover_animation": "float"
          },
          "weight": 1.0,
          "target_node": "kantin_003_observe"
        },
        {
          "choice_id": "ch_kantin_engage",
          "emotion_category": "proaktif_bertanya",
          "display": {
            "icon_url": "assets/icons/choices/tap_shoulder.svg",
            "icon_size": 56,
            "label": "Gabung ngobrol",
            "color_accent": "#55EFC4",
            "hover_animation": "bounce"
          },
          "weight": 1.0,
          "target_node": "kantin_003_engage"
        }
      ]
    },
    {
      "node_id": "kantin_CHECKPOINT_1",
      "type": "checkpoint",
      "is_checkpoint": true,
      "sequence": 6,
      "ai_routing": {
        "evaluate_last_n_choices": 5,
        "rules": [
          {
            "id": "rule_engage_dominant",
            "conditions": ["proaktif_bertanya", "empati"],
            "threshold": 0.4,
            "target_node": "kantin_007_empathic_path",
            "description": "Pengguna cenderung proaktif → lanjut ke skenario tantangan koneksi sosial"
          },
          {
            "id": "rule_withdraw_dominant",
            "conditions": ["menarik_diri"],
            "threshold": 0.5,
            "target_node": "kantin_007_reflection_path",
            "description": "Pengguna cenderung menarik diri → fokus pada pemahaman perasaan sendiri"
          },
          {
            "id": "rule_observe_dominant",
            "conditions": ["ragu_observasi"],
            "threshold": 0.4,
            "target_node": "kantin_007_balanced_path",
            "description": "Pengguna cenderung observasi → jalur ekplorasi bertahap"
          }
        ],
        "default_node": "kantin_007_balanced_path"
      },
      "visuals": {
        "transition": "fade_to_black",
        "loading_visual": {
          "type": "emotion_orb_animation",
          "text": "Cerita berlanjut..."
        }
      }
    },
    {
      "node_id": "kantin_ENDING_01",
      "type": "ending",
      "sequence": 10,
      "ending_type": "reflection",
      "visuals": {
        "background": "assets/bg/sunset_school.webp",
        "overlay": "gradient_warm"
      },
      "reflection_content": {
        "summary_title": "Perjalananmu Hari Ini",
        "dominant_emotion_label": "{dominant_emotion_display}",
        "insight_text": "Merasa tidak diikutsertakan itu wajar dan manusiawi. Yang terpenting adalah kamu mengenali perasaan itu.",
        "emotion_visual": {
          "type": "emotion_wheel",
          "highlight": "{dominant_emotion}"
        },
        "coping_tip": {
          "title": "Tips Kecil",
          "text": "Saat merasa terasing, coba tuliskan 1 hal yang kamu rasakan — itu langkah pertama yang hebat!"
        },
        "next_actions": [
          {"label": "Main Lagi", "action": "replay_scenario"},
          {"label": "Skenario Lain", "action": "goto_scenarios"},
          {"label": "Bagikan ke Guru", "action": "share_teacher"}
        ]
      }
    }
  ]
}
```

---

## 6. KOMPONEN UI GAME

### 6.1 Dialogue Box Component

```html
<!-- Struktur HTML Dialogue Box -->
<div class="dialogue-container" role="dialog" aria-live="polite">
  
  <!-- Speaker Avatar (jika ada) -->
  <div class="speaker-avatar" aria-hidden="true">
    <img src="[avatar_url]" alt="" class="avatar-img">
    <div class="avatar-emotion-ring [emotion-class]"></div>
  </div>

  <!-- Teks Dialogue -->
  <div class="dialogue-text-wrapper">
    <span class="speaker-name" aria-label="Pembicara">Rina</span>
    <p class="dialogue-text" id="dialogue-content">
      <!-- Teks diisi via typewriter effect -->
    </p>
    <button class="skip-btn" aria-label="Lewati animasi teks">
      <span>Lewati ▶▶</span>
    </button>
  </div>

  <!-- BISINDO Toggle (jika tersedia) -->
  <button class="bisindo-toggle" aria-label="Tampilkan bahasa isyarat">
    🤟 BISINDO
  </button>

</div>

<!-- BISINDO Overlay Panel -->
<div class="bisindo-panel" hidden>
  <video src="[bisindo_url]" autoplay loop muted playsinline></video>
  <button class="bisindo-close" aria-label="Tutup panel bahasa isyarat">✕</button>
</div>
```

### 6.2 Choice Button Component

```html
<!-- Pilihan Interaktif -->
<div class="choices-container" role="group" aria-label="Pilih tindakanmu">
  
  <!-- Setiap choice -->
  <button 
    class="choice-btn" 
    data-choice-id="ch_01_engage"
    data-emotion="proaktif"
    style="--accent: #55EFC4;"
    aria-label="Pilihan: Gabung ngobrol. Emosi: Proaktif"
  >
    <div class="choice-icon-wrapper">
      <img src="assets/icons/tap_shoulder.svg" class="choice-icon" alt="" aria-hidden="true">
      <div class="choice-glow"></div>
    </div>
    <span class="choice-label">Gabung ngobrol</span>
    <div class="choice-ripple"></div>
  </button>

</div>
```

### 6.3 CSS Animasi Choice Button

```css
.choice-btn {
  --accent: #6C63FF;
  background: rgba(255,255,255,0.05);
  border: 2px solid rgba(255,255,255,0.1);
  border-radius: 16px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  overflow: hidden;
}

.choice-btn:hover {
  background: color-mix(in srgb, var(--accent) 20%, transparent);
  border-color: var(--accent);
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 8px 24px color-mix(in srgb, var(--accent) 30%, transparent);
}

.choice-btn:active {
  transform: scale(0.97);
  transition-duration: 0.1s;
}

/* Ripple effect saat dipilih */
.choice-btn::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at var(--x,50%) var(--y,50%), 
    color-mix(in srgb, var(--accent) 60%, transparent), 
    transparent 70%);
  opacity: 0;
  transition: opacity 0.5s;
}

.choice-btn.selected::after {
  opacity: 1;
  animation: ripple-out 0.6s ease-out forwards;
}

@keyframes ripple-out {
  from { transform: scale(0.5); opacity: 1; }
  to   { transform: scale(2); opacity: 0; }
}
```

### 6.4 Emotion Feedback Visual

Setelah pilihan dibuat, tampilkan **emotion flash** — visual singkat yang merepresentasikan emosi terpilih:

```javascript
// emotion_feedback.js
const EMOTION_VISUALS = {
  menarik_diri: {
    color: '#74B9FF',
    icon: '🌧️',
    particle: 'rain_drops',
    duration: 1200,
  },
  proaktif_bertanya: {
    color: '#55EFC4',
    icon: '✨',
    particle: 'sparkles',
    duration: 800,
  },
  ragu_observasi: {
    color: '#FDCB6E',
    icon: '🔍',
    particle: 'floating_dots',
    duration: 1000,
  },
};

function showEmotionFeedback(emotionCategory) {
  const visual = EMOTION_VISUALS[emotionCategory];
  const overlay = document.createElement('div');
  overlay.className = 'emotion-flash-overlay';
  overlay.style.setProperty('--flash-color', visual.color);
  
  // Tampilkan overlay selama visual.duration ms
  document.body.appendChild(overlay);
  setTimeout(() => overlay.remove(), visual.duration);
}
```

### 6.5 HUD (Heads-Up Display)

```html
<!-- Game HUD — always visible -->
<header class="game-hud" role="banner">
  
  <!-- Kiri: Progres Skenario -->
  <div class="hud-progress" aria-label="Progres cerita">
    <div class="progress-dots">
      <!-- Dots diisi dinamis sesuai jumlah scene -->
      <span class="dot active" aria-label="Scene 1 dari 8"></span>
      <span class="dot" aria-label="Scene 2 dari 8"></span>
      <!-- ... -->
    </div>
    <span class="progress-label">Scene 2/8</span>
  </div>

  <!-- Tengah: Judul Skenario -->
  <h1 class="hud-title">Jam Istirahat</h1>

  <!-- Kanan: Controls -->
  <div class="hud-controls">
    <button class="hud-btn" aria-label="Pengaturan visual" id="settings-btn">⚙️</button>
    <button class="hud-btn" aria-label="Simpan dan keluar" id="save-exit-btn">💾</button>
  </div>

</header>
```

---

## 7. SKENARIO & KONTEN NARATIF LENGKAP

### 7.1 Daftar Skenario (6 Skenario Tahap 1)

| # | ID | Judul | Setting | Tema Emosi | Durasi |
|---|----|----|---|---|---|
| 1 | SCN_01 | Jam Istirahat di Kantin | Kantin sekolah | Keterasingan, Keberanian | 8 menit |
| 2 | SCN_02 | Tugas Kelompok | Kelas | Konflik, Kompromi | 10 menit |
| 3 | SCN_03 | Pertengkaran dengan Sahabat | Koridor | Amarah, Rekonsiliasi | 10 menit |
| 4 | SCN_04 | Presentasi di Depan Kelas | Kelas | Kecemasan, Kebanggaan | 7 menit |
| 5 | SCN_05 | Cyberbullying di Grup Chat | Rumah/HP | Penghinaan, Keteguhan | 12 menit |
| 6 | SCN_06 | Hari Pertama Kelas Baru | Gerbang sekolah | Ketidakpastian, Penerimaan | 8 menit |

### 7.2 Skenario 1 — Alur Lengkap: "Jam Istirahat di Kantin"

#### Jalur A: Menarik Diri
```
kantin_001 (Dialog intro)
  ↓
kantin_002 (Choice: Withdraw / Observe / Engage)
  ↓ [Withdraw dipilih]
kantin_003_W (MC duduk sendiri di pojok)
  "Lebih aman main HP sendiri..."
  ↓
kantin_004_W (Momen refleksi: notifikasi HP dari grup)
  [Pilihan: Balas / Abaikan]
  ↓ [Balas]
kantin_005_WA (MC mengirim pesan, menunggu...)
  ↓
kantin_006_WA (Tidak ada yang balas — fade silence visual)
  ↓
kantin_CHECKPOINT_1
  [AI: withdraw dominant → reflection path]
  ↓
kantin_007_R (Reflection Path — MC di perjalanan pulang)
  "Tadi aku memilih untuk sendiri... rasanya..."
  [Emotion wheel appears: pilih kata emosi]
  ↓
kantin_008_R (Insight + BISINDO clip: tanda untuk "kesepian")
  ↓
kantin_ENDING_01
```

#### Jalur B: Bergabung (Engage)
```
kantin_001 → kantin_002
  ↓ [Engage dipilih]
kantin_003_E (MC mendekati grup)
  ↓
kantin_004_E (Teman tidak langsung notice — akward)
  [Pilihan: Tap bahu / Tunggu / Balik pergi]
  ↓ [Tap bahu]
kantin_005_EA (Teman menoleh — ekspresi surprised)
  ↓
kantin_006_EA (MC pakai gestur — menunjuk ke meja kosong)
  [Teman mengangguk — senyum]
  ↓
kantin_CHECKPOINT_1
  [AI: proaktif dominant → empathic path]
  ↓
kantin_007_E (Makan bersama — koneksi terbentuk)
  "Ternyata... tidak sesulit yang aku bayangkan."
  ↓
kantin_008_E (BISINDO clip: tanda untuk "berani")
  ↓
kantin_ENDING_02 (Ending versi koneksi)
```

### 7.3 Skenario 3 — "Pertengkaran dengan Sahabat" (Detail Penuh)

**Konteks:** MC dan sahabatnya Dika (juga tunarungu) bertengkar karena kesalahpahaman komunikasi — Dika tidak menyampaikan pesan penting via catatan, MC merasa diabaikan.

**Tujuan Emosi:**
- Mengenali perbedaan antara kemarahan impulsif dan kemarahan yang disampaikan asertif
- Memahami bahwa konflik bisa diselesaikan dengan komunikasi

**Node Kunci:**
```json
{
  "node_id": "sahabat_004_anger",
  "type": "choice",
  "dialogue": {
    "text": "Dika diam saja. Dadamu terasa panas.",
    "emotion_context": "anger"
  },
  "visuals": {
    "ambient_color": "#FF6B6B",
    "effects": [{"type": "screen_shake", "intensity": 0.3}]
  },
  "choices": [
    {
      "choice_id": "ch_shout",
      "emotion_category": "konfrontatif_impulsif",
      "label": "Lambaikan tangan keras",
      "icon": "hand_wave_angry.svg"
    },
    {
      "choice_id": "ch_write",
      "emotion_category": "asertif",
      "label": "Tulis di buku",
      "icon": "write_note.svg"
    },
    {
      "choice_id": "ch_breathe",
      "emotion_category": "regulasi_diri",
      "label": "Tarik napas dulu",
      "icon": "breathe.svg"
    }
  ]
}
```

---

## 8. SISTEM EMOSI & ADAPTIVE AI

### 8.1 Taksonomi Emosi INA-C

```yaml
Kategori Utama (Level 1):
  1. Menarik Diri:
     sub: [isolasi_pasif, penghindaran_aktif, kesendirian_nyaman]
  
  2. Ekspresi Positif:
     sub: [proaktif_bertanya, empati, keberanian, kebahagiaan]
  
  3. Regulasi:
     sub: [observasi, refleksi, napas_sadar, delay_respon]
  
  4. Ekspresi Negatif:
     sub: [konfrontatif_impulsif, frustrasi_tertahan, kecemasan]

Mapping ke Kategori Klinis (untuk Teacher Dashboard):
  menarik_diri → "Social Withdrawal"
  proaktif → "Approach Coping"  
  regulasi → "Emotion Regulation"
  konfrontatif → "Reactive Aggression"
```

### 8.2 Emotion Weight Algorithm (Lengkap)

```python
# backend/ai/emotion_engine.py

from dataclasses import dataclass
from typing import List
from collections import defaultdict
import math

@dataclass
class InteractionLog:
    node_id: str
    choice_id: str
    emotion_category: str
    response_time_ms: int
    timestamp: float

def compute_emotion_profile(logs: List[InteractionLog]) -> dict:
    """
    Menghitung profil emosi komprehensif dari log interaksi.
    
    Returns:
        {
          'weights': {...},           # Bobot per kategori emosi
          'dominant': str,            # Kategori dominan
          'consistency': float,       # 0-1, seberapa konsisten
          'trend': str,               # 'improving', 'stable', 'declining'
          'response_speed': str,      # 'reflective', 'instinctive'
        }
    """
    if not logs:
        return {}
    
    n = len(logs)
    weights = defaultdict(float)
    
    for i, log in enumerate(logs):
        # 1. Recency weight (eksponensial decay dari awal ke akhir)
        recency = math.exp((i - n + 1) * 0.3)
        
        # 2. Speed weight (response cepat = lebih instinktif, cek apakah kategori sesuai)
        fast_threshold_ms = 2500
        speed_factor = 1.2 if log.response_time_ms < fast_threshold_ms else 0.9
        
        weights[log.emotion_category] += recency * speed_factor
    
    # Normalisasi
    total = sum(weights.values())
    normalized = {k: round(v / total, 3) for k, v in weights.items()}
    
    # Dominant emotion
    dominant = max(normalized, key=normalized.get)
    
    # Consistency (entropi terbalik)
    entropy = -sum(v * math.log(v + 1e-10) for v in normalized.values())
    max_entropy = math.log(len(normalized) + 1e-10)
    consistency = round(1 - (entropy / max_entropy), 2)
    
    # Trend (bandingkan separuh awal vs akhir)
    mid = n // 2
    early_dominant = _get_dominant(logs[:mid])
    late_dominant = _get_dominant(logs[mid:])
    
    positive_cats = {'proaktif_bertanya', 'empati', 'regulasi_diri', 'asertif'}
    trend = 'stable'
    if late_dominant in positive_cats and early_dominant not in positive_cats:
        trend = 'improving'
    elif late_dominant not in positive_cats and early_dominant in positive_cats:
        trend = 'declining'
    
    # Response speed profile
    avg_speed = sum(l.response_time_ms for l in logs) / n
    speed_profile = 'reflective' if avg_speed > 4000 else 'instinctive'
    
    return {
        'weights': normalized,
        'dominant': dominant,
        'consistency': consistency,
        'trend': trend,
        'response_speed': speed_profile,
        'total_interactions': n,
    }
```

### 8.3 Adaptive Path Rules — Contoh Skenario 1

```json
{
  "checkpoint_id": "kantin_CHECKPOINT_1",
  "evaluate_last_n": 4,
  "rules": [
    {
      "id": "empathic_path",
      "condition": {
        "type": "weight_threshold",
        "emotion": "proaktif_bertanya",
        "operator": ">=",
        "value": 0.4
      },
      "target_node": "kantin_007_empathic",
      "label": "Jalur Koneksi Sosial"
    },
    {
      "id": "reflective_path",
      "condition": {
        "type": "weight_threshold",
        "emotion": "menarik_diri",
        "operator": ">=",
        "value": 0.5
      },
      "target_node": "kantin_007_reflection",
      "label": "Jalur Refleksi Diri"
    },
    {
      "id": "exploration_path",
      "condition": {
        "type": "dominant_is",
        "emotions": ["ragu_observasi", "netral"]
      },
      "target_node": "kantin_007_exploration",
      "label": "Jalur Eksplorasi"
    }
  ],
  "default_node": "kantin_007_exploration"
}
```

---

## 9. DATABASE SCHEMA (FIRESTORE)

### 9.1 Skema Koleksi Lengkap

```
Firestore Database
│
├── schools/                          (Koleksi sekolah)
│   └── {school_id}/
│       ├── school_name: string
│       ├── region_code: string
│       ├── created_at: timestamp
│       └── settings: map
│           ├── allow_anonymous: bool
│           └── dashboard_access: ["email1", "email2"]
│
├── users/                            (Koleksi siswa — anonim)
│   └── {user_id}/                   (Firebase Auth UID)
│       ├── school_id: string (FK)
│       ├── nickname: string
│       ├── avatar_config: map
│       │   ├── avatar_id: string
│       │   └── theme_color: string
│       ├── join_date: timestamp
│       └── settings: map
│           └── text_size: "normal" | "large"
│
├── sessions/                         (Koleksi sesi bermain)
│   └── {session_id}/
│       ├── user_id: string (FK)
│       ├── school_id: string (denormalized)
│       ├── scenario_id: string
│       ├── start_time: timestamp
│       ├── end_time: timestamp?
│       ├── completed: bool
│       ├── final_emotion_profile: map   (hasil compute_emotion_profile)
│       │   ├── weights: map
│       │   ├── dominant: string
│       │   ├── consistency: float
│       │   └── trend: string
│       └── adaptive_paths_taken: array<string>
│
├── interaction_logs/                 (Koleksi log interaksi mikro)
│   └── {log_id}/
│       ├── session_id: string (FK)
│       ├── user_id: string (denormalized)
│       ├── school_id: string (denormalized)
│       ├── scenario_id: string
│       ├── node_id: string
│       ├── choice_id: string
│       ├── emotion_category: string
│       ├── response_time_ms: number
│       └── timestamp: timestamp
│
├── scenarios/                        (Koleksi konfigurasi skenario)
│   └── {scenario_id}/
│       ├── title: string
│       ├── description: string
│       ├── version: string
│       ├── published: bool
│       ├── metadata: map
│       └── node_graph_url: string     (URL ke JSON di Firebase Storage)
│
└── teacher_reports/                  (Laporan otomatis per kelas)
    └── {report_id}/
        ├── school_id: string
        ├── generated_at: timestamp
        ├── period: map
        ├── class_summary: map
        └── flagged_students: array    (opt-in, hanya agregat)
```

### 9.2 Firestore Security Rules

```javascript
// firestore.rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users hanya bisa baca/tulis data mereka sendiri
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Sessions — user bisa buat dan baca milik sendiri
    match /sessions/{sessionId} {
      allow create: if request.auth != null && 
                       request.resource.data.user_id == request.auth.uid;
      allow read, update: if resource.data.user_id == request.auth.uid;
    }
    
    // Logs — hanya create (immutable)
    match /interaction_logs/{logId} {
      allow create: if request.auth != null;
      allow read: if false; // Hanya backend yang bisa baca
    }
    
    // Scenarios — read public
    match /scenarios/{scenarioId} {
      allow read: if resource.data.published == true;
      allow write: if false; // Hanya admin
    }
    
    // Teacher reports — hanya teacher dari sekolah yang sama
    match /teacher_reports/{reportId} {
      allow read: if isTeacherOf(resource.data.school_id);
    }
    
    function isTeacherOf(schoolId) {
      return exists(/databases/$(database)/documents/schools/$(schoolId)/teachers/$(request.auth.uid));
    }
  }
}
```

---

## 10. API ENDPOINTS (FASTAPI)

### 10.1 Daftar Lengkap Endpoints

```
BASE URL: https://api.ina-c.id/v1

AUTH
  POST  /auth/anonymous         Buat akun anonim baru
  POST  /auth/link-google       Hubungkan akun anonim ke Google

GAME
  GET   /scenarios              List semua skenario tersedia
  GET   /scenarios/{id}         Detail & metadata skenario
  GET   /scenarios/{id}/graph   Download JSON narrative graph
  
  POST  /sessions               Mulai sesi baru
  PATCH /sessions/{id}          Update state sesi (end_time, completed)
  
  POST  /interactions           Kirim batch log interaksi
  
  POST  /ai/checkpoint          Proses AI routing di checkpoint
  Request: { session_id, checkpoint_id, recent_logs: [] }
  Response: { target_node_id, emotion_profile, path_label }

TEACHER
  GET   /teacher/school/{id}/students   List siswa (tanpa PII)
  GET   /teacher/school/{id}/overview   Ringkasan kelas
  GET   /teacher/student/{id}/timeline  Timeline sesi siswa
  GET   /teacher/student/{id}/emotions  Profil emosi per skenario
  GET   /teacher/export/{school_id}     Export CSV laporan

ADMIN (Internal)
  POST  /admin/scenarios        Upload skenario baru
  PATCH /admin/scenarios/{id}   Update skenario
  GET   /admin/health           Health check
```

### 10.2 Contoh Request/Response

#### POST /ai/checkpoint
```json
// Request
{
  "session_id": "sess_abc123",
  "checkpoint_id": "kantin_CHECKPOINT_1",
  "recent_logs": [
    {"node_id": "kantin_002", "choice_id": "ch_withdraw", "emotion_category": "menarik_diri", "response_time_ms": 2100},
    {"node_id": "kantin_004_W", "choice_id": "ch_ignore", "emotion_category": "menarik_diri", "response_time_ms": 3500}
  ]
}

// Response
{
  "target_node_id": "kantin_007_reflection",
  "emotion_profile": {
    "weights": {"menarik_diri": 0.72, "ragu_observasi": 0.28},
    "dominant": "menarik_diri",
    "consistency": 0.81,
    "trend": "stable",
    "response_speed": "reflective"
  },
  "path_label": "Jalur Refleksi Diri",
  "transition_text": "Cerita berlanjut..."
}
```

---

## 11. TEACHER DASHBOARD

### 11.1 Halaman Dashboard Utama

```python
# dashboard/app.py (Streamlit)
import streamlit as st
import pandas as pd
import plotly.express as px
from firebase_admin import firestore

st.set_page_config(
    page_title="INA-C Dashboard Guru",
    page_icon="📊",
    layout="wide"
)

def main():
    st.title("📊 Dashboard Perkembangan Siswa")
    
    # Sidebar: Pilih kelas
    with st.sidebar:
        st.image("assets/logo_ina_c.png", width=120)
        school_id = st.session_state.get('school_id')
        selected_class = st.selectbox("Pilih Kelas", get_classes(school_id))
    
    # Overview metrics
    col1, col2, col3, col4 = st.columns(4)
    with col1:
        st.metric("Total Siswa Aktif", "28", "+3 minggu ini")
    with col2:
        st.metric("Skenario Diselesaikan", "142", "+18 kemarin")
    with col3:
        st.metric("Emosi Proaktif (%)", "34%", "+5% bulan ini")
    with col4:
        st.metric("Avg Waktu Bermain", "9.2 menit", "-0.8 menit")
    
    # Heatmap emosi kelas
    st.subheader("🎭 Peta Emosi Kelas")
    emotion_df = get_class_emotion_data(selected_class)
    fig = px.density_heatmap(
        emotion_df, x='scenario', y='emotion_category',
        color_continuous_scale='RdYlGn'
    )
    st.plotly_chart(fig, use_container_width=True)
    
    # Timeline per siswa
    st.subheader("📅 Aktivitas Siswa (30 Hari Terakhir)")
    timeline_df = get_activity_timeline(selected_class)
    st.dataframe(timeline_df, use_container_width=True)
```

### 11.2 Visualisasi Tersedia

| Visualisasi | Library | Deskripsi |
|---|---|---|
| Emotion Heatmap | Plotly | Grid skenario vs kategori emosi per kelas |
| Radial Emotion Chart | Plotly | Profil emosi individual per siswa |
| Progress Timeline | Altair | Aktivitas harian selama 30/60/90 hari |
| Sankey Diagram | Plotly | Alur pilihan cerita yang paling sering diambil |
| Bubble Chart | Plotly | Perbandingan kecepatan respon vs kategori emosi |

### 11.3 Laporan PDF Otomatis

```python
# Laporan bulanan auto-generate
def generate_monthly_report(school_id: str, month: str) -> bytes:
    """
    Menghasilkan laporan PDF ringkasan bulanan.
    Tidak berisi nama siswa — hanya ID dan data agregat.
    """
    data = aggregate_monthly_data(school_id, month)
    
    pdf = ReportLab()
    pdf.add_logo()
    pdf.add_header(f"Laporan Bulanan INA-C — {month}")
    pdf.add_section("Ringkasan Partisipasi", data['participation'])
    pdf.add_emotion_chart(data['emotion_distribution'])
    pdf.add_section("Catatan Perkembangan", data['insights'])
    pdf.add_disclaimer("Data ini bersifat anonim dan hanya untuk keperluan evaluasi pendidikan.")
    
    return pdf.to_bytes()
```

---

## 12. AKSESIBILITAS & INKLUSI

### 12.1 Checklist WCAG 2.1 AA

- [x] **Kontras teks:** Semua teks ≥ 4.5:1 contrast ratio
- [x] **Ukuran font:** Minimum 16px body, dapat diperbesar via settings
- [x] **Focus visible:** Semua elemen interaktif memiliki focus ring yang jelas
- [x] **Keyboard navigation:** Tab order logis, semua choice bisa diakses keyboard
- [x] **Screen reader:** Semua gambar punya alt text, ARIA labels
- [x] **Motion:** Animasi dapat dinonaktifkan via `prefers-reduced-motion`
- [x] **Color not sole indicator:** Emosi selalu disertai ikon SELAIN warna

### 12.2 Fitur Aksesibilitas Khusus Tunarungu

```javascript
// settings_accessibility.js
const ACCESSIBILITY_OPTIONS = {
  // Visual rhythm sebagai pengganti audio cues
  visual_rhythm: {
    dialogue_pulse: true,     // Outline berkedip saat ada dialog baru
    choice_vibration: false,  // Device vibration saat pilihan muncul
    transition_flash: true,   // Flash putih singkat saat scene berganti
  },
  
  // Teks & readabilitas
  text: {
    size: 'normal',           // 'normal' | 'large' | 'xlarge'
    font: 'nunito',           // 'nunito' | 'opendyslexic'
    line_height: 1.8,
    max_chars_per_line: 45,
  },
  
  // BISINDO
  bisindo: {
    auto_show: false,         // Tampil otomatis atau perlu di-toggle
    size: 'medium',           // 'small' | 'medium' | 'large'
    position: 'bottom-right', // Posisi panel BISINDO
  },
  
  // Navigasi
  navigation: {
    auto_advance: false,      // Dialogue maju otomatis atau perlu tap
    tap_anywhere: true,       // Tap di mana saja untuk next dialogue
    confirm_choice: false,    // Konfirmasi sebelum pilihan final
  },
};
```

### 12.3 BISINDO Integration

```javascript
// bisindo_player.js
class BISINDOPlayer {
  constructor(containerEl) {
    this.container = containerEl;
    this.isVisible = false;
    this.clips = new Map(); // Cache clips yang sudah diload
  }
  
  async loadClip(clipUrl) {
    if (this.clips.has(clipUrl)) return;
    
    const video = document.createElement('video');
    video.src = clipUrl;
    video.muted = true;
    video.loop = false;
    video.preload = 'metadata';
    
    this.clips.set(clipUrl, video);
  }
  
  show(clipUrl) {
    const video = this.clips.get(clipUrl);
    if (!video) return;
    
    this.container.innerHTML = '';
    this.container.appendChild(video);
    this.container.removeAttribute('hidden');
    video.currentTime = 0;
    video.play();
    this.isVisible = true;
    
    // Auto-hide setelah video selesai
    video.onended = () => this.hide();
  }
  
  hide() {
    this.container.setAttribute('hidden', '');
    this.isVisible = false;
  }
}
```

---

## 13. ANIMASI & SOUND DESIGN

### 13.1 Sistem Animasi

```css
/* === TRANSITION SCENES === */

/* Fade ke hitam (scene change) */
@keyframes scene-fade-out {
  0%   { opacity: 1; }
  40%  { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes scene-fade-in {
  0%   { opacity: 0; }
  60%  { opacity: 0; }
  100% { opacity: 1; }
}

/* Slide horizontal (choice consequence reveal) */
@keyframes slide-from-right {
  from { transform: translateX(100px); opacity: 0; }
  to   { transform: translateX(0); opacity: 1; }
}

/* Character entrance */
@keyframes char-rise {
  from { transform: translateY(20px) scale(0.95); opacity: 0; }
  to   { transform: translateY(0) scale(1); opacity: 1; }
}

/* Emotion flash overlay */
@keyframes emotion-flash {
  0%   { opacity: 0; }
  20%  { opacity: 0.4; }
  100% { opacity: 0; }
}

/* Typewriter cursor blink */
@keyframes cursor-blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}

/* Choice button appear (stagger delay per button) */
@keyframes choice-appear {
  from { transform: translateY(30px) scale(0.9); opacity: 0; }
  to   { transform: translateY(0) scale(1); opacity: 1; }
}

.choice-btn:nth-child(1) { animation-delay: 0.1s; }
.choice-btn:nth-child(2) { animation-delay: 0.2s; }
.choice-btn:nth-child(3) { animation-delay: 0.3s; }
```

### 13.2 Visual Rhythm System (Pengganti Audio)

Karena target pengguna adalah tunarungu, semua cues audio digantikan dengan **visual rhythm**:

| Audio Cue Konvensional | Visual Rhythm INA-C |
|---|---|
| BGM tone berubah | Background ambient color bergeser |
| SFX pilihan | Ripple + glow dari tombol |
| Notifikasi | Pulse animasi pada elemen UI |
| Ketegangan naik | Vignette screen edges menguat |
| Suasana damai | Particle gentle floating |
| Respon positif | Screen flash hijau halus + sparkle |

```javascript
// visual_rhythm.js
class VisualRhythmSystem {
  static applyMood(mood) {
    const moods = {
      tense: {
        vignette: 0.6,
        ambient: '#FF6B6B',
        pulse_speed: 'fast',
        particle: 'static',
      },
      calm: {
        vignette: 0.1,
        ambient: '#55EFC4',
        pulse_speed: 'slow',
        particle: 'gentle_float',
      },
      sad: {
        vignette: 0.4,
        ambient: '#74B9FF',
        pulse_speed: 'very_slow',
        particle: 'rain',
      },
      happy: {
        vignette: 0.0,
        ambient: '#FFD93D',
        pulse_speed: 'medium',
        particle: 'sparkle',
      },
    };
    
    const config = moods[mood];
    document.documentElement.style.setProperty('--vignette-intensity', config.vignette);
    document.documentElement.style.setProperty('--ambient-color', config.ambient);
    ParticleSystem.setMode(config.particle);
    PulseAnimator.setSpeed(config.pulse_speed);
  }
}
```

---

## 14. IMPLEMENTASI KODE LENGKAP

### 14.1 Entry Point — main.js

```javascript
// src/main.js
import { GameEngine } from './engine/GameEngine.js';
import { StateManager } from './state/StateManager.js';
import { UIController } from './ui/UIController.js';
import { TelemetryService } from './services/TelemetryService.js';
import { AccessibilityManager } from './a11y/AccessibilityManager.js';

class INACApp {
  constructor() {
    this.state = new StateManager();
    this.ui = new UIController(document.getElementById('game-root'));
    this.engine = new GameEngine(this.state, this.ui);
    this.telemetry = new TelemetryService();
    this.a11y = new AccessibilityManager();
  }
  
  async init() {
    // Load user preferences
    await this.a11y.loadPreferences();
    
    // Authenticate anonymously
    await this.telemetry.initAuth();
    
    // Show landing screen
    this.ui.showScreen('landing');
    
    // Preload common assets
    await this.engine.preloadCommonAssets();
    
    console.log('INA-C initialized ✓');
  }
}

// Boot
document.addEventListener('DOMContentLoaded', () => {
  const app = new INACApp();
  app.init();
});
```

### 14.2 Game Engine Core

```javascript
// src/engine/GameEngine.js
export class GameEngine {
  constructor(state, ui) {
    this.state = state;
    this.ui = ui;
    this.currentGraph = null;
    this.nodeCache = new Map();
  }
  
  async loadScenario(scenarioId) {
    const graphUrl = await fetchScenarioGraphUrl(scenarioId);
    const response = await fetch(graphUrl);
    this.currentGraph = await response.json();
    
    // Index nodes by ID
    this.currentGraph.nodes.forEach(node => {
      this.nodeCache.set(node.node_id, node);
    });
    
    this.state.startSession(scenarioId);
  }
  
  async goToNode(nodeId) {
    // Handle AI checkpoint
    if (nodeId === 'EVALUATE_AI_CHECKPOINT') {
      nodeId = await this.resolveAICheckpoint();
    }
    
    const node = this.nodeCache.get(nodeId);
    if (!node) throw new Error(`Node not found: ${nodeId}`);
    
    this.state.setCurrentNode(nodeId);
    await this.ui.renderNode(node);
  }
  
  async resolveAICheckpoint() {
    const recentLogs = this.state.getRecentLogs(5);
    const response = await fetch('/api/v1/ai/checkpoint', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        session_id: this.state.sessionId,
        checkpoint_id: this.state.currentNodeId,
        recent_logs: recentLogs,
      }),
    });
    const data = await response.json();
    return data.target_node_id;
  }
  
  async handleChoice(choice) {
    // Record interaction
    this.state.recordInteraction({
      node_id: this.state.currentNodeId,
      choice_id: choice.choice_id,
      emotion_category: choice.emotion_category,
      response_time_ms: this.state.getNodeElapsedTime(),
    });
    
    // Visual feedback
    this.ui.showEmotionFeedback(choice.emotion_category);
    
    // Navigate
    await this.goToNode(choice.target_node);
  }
}
```

### 14.3 FastAPI Backend — Main

```python
# backend/main.py
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import firebase_admin
from firebase_admin import firestore, auth

app = FastAPI(title="INA-C API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://ina-c.id", "http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Firebase init
firebase_admin.initialize_app()
db = firestore.client()

# === MODELS ===
class InteractionLog(BaseModel):
    node_id: str
    choice_id: str
    emotion_category: str
    response_time_ms: int

class CheckpointRequest(BaseModel):
    session_id: str
    checkpoint_id: str
    recent_logs: List[InteractionLog]

# === ROUTES ===
@app.post("/v1/ai/checkpoint")
async def process_checkpoint(req: CheckpointRequest, user=Depends(verify_token)):
    # Load checkpoint rules dari Firestore
    checkpoint_ref = db.collection('checkpoints').document(req.checkpoint_id)
    checkpoint_doc = checkpoint_ref.get()
    
    if not checkpoint_doc.exists:
        raise HTTPException(404, "Checkpoint not found")
    
    rules = checkpoint_doc.to_dict()
    
    # Compute emotion profile
    profile = compute_emotion_profile(req.recent_logs)
    
    # Determine path
    target_node = determine_adaptive_path(profile['weights'], rules)
    
    # Log ke Firestore
    db.collection('sessions').document(req.session_id).update({
        'adaptive_paths_taken': firestore.ArrayUnion([target_node]),
        'last_emotion_profile': profile,
    })
    
    return {
        "target_node_id": target_node,
        "emotion_profile": profile,
        "path_label": rules['rules_map'].get(target_node, {}).get('label', ''),
    }

@app.post("/v1/interactions/batch")
async def save_interactions(logs: List[dict], user=Depends(verify_token)):
    batch = db.batch()
    for log in logs:
        ref = db.collection('interaction_logs').document()
        batch.set(ref, {**log, 'user_id': user['uid']})
    batch.commit()
    return {"saved": len(logs)}
```

---

## 15. DEPLOYMENT & DEVOPS

### 15.1 Docker Compose (Development)

```yaml
# docker-compose.yml
version: '3.9'

services:
  frontend:
    build: ./frontend
    ports: ["5173:5173"]
    volumes: ["./frontend:/app"]
    environment:
      - VITE_API_URL=http://backend:8000
      - VITE_FIREBASE_PROJECT_ID=ina-c-dev
    
  backend:
    build: ./backend
    ports: ["8000:8000"]
    environment:
      - FIREBASE_PROJECT_ID=ina-c-dev
      - FIREBASE_CREDENTIALS=/run/secrets/firebase_key
    secrets: [firebase_key]
    
  dashboard:
    build: ./dashboard
    ports: ["8501:8501"]
    environment:
      - FIREBASE_PROJECT_ID=ina-c-dev
    depends_on: [backend]

secrets:
  firebase_key:
    file: ./secrets/firebase-service-account.json
```

### 15.2 CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy INA-C

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run frontend tests
        run: cd frontend && npm test
      - name: Run backend tests
        run: cd backend && pytest

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to Cloud Run
        run: |
          gcloud run deploy ina-c-api \
            --source ./backend \
            --region asia-southeast2 \
            --allow-unauthenticated

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - name: Build & deploy to Firebase Hosting
        run: |
          cd frontend && npm run build
          firebase deploy --only hosting
```

### 15.3 Estimasi Biaya (Monthly, 500 pengguna aktif)

| Layanan | Estimasi/Bulan |
|---|---|
| Firebase Firestore (reads/writes) | Rp 45.000 |
| Firebase Storage (media assets) | Rp 30.000 |
| Cloud Run (backend) | Rp 60.000 |
| Firebase Hosting (frontend) | Rp 0 (free tier) |
| **Total** | **~Rp 135.000/bulan** |

---

## 16. TESTING & QA

### 16.1 Test Plan

```markdown
## Unit Tests
- [ ] GameEngine.goToNode() — node resolution benar
- [ ] GameEngine.resolveAICheckpoint() — routing sesuai rules
- [ ] compute_emotion_profile() — weighted calculation akurat
- [ ] determine_adaptive_path() — rule matching benar

## Integration Tests
- [ ] POST /ai/checkpoint — end-to-end flow
- [ ] Firestore write/read — data integrity
- [ ] Anonymous auth flow

## User Acceptance Testing (UAT)
Sesi pengujian dengan:
- 5 siswa SLB-B usia 14-16 tahun
- 2 guru pendamping khusus
- 1 terapis

Metrik:
- Task completion rate ≥ 85%
- SUS Score ≥ 70
- Zero confusion incidents pada choice buttons
- BISINDO panel digunakan ≥ 60% sesi
```

### 16.2 Performance Targets

| Metrik | Target |
|---|---|
| First Contentful Paint | < 1.5 detik |
| Time to Interactive | < 3 detik |
| Scene transition | < 400ms |
| API checkpoint response | < 800ms |
| Lighthouse Score (Accessibility) | ≥ 95 |
| Bundle size (JS) | < 200KB gzip |

---

## LAMPIRAN A — Asset List Lengkap

### Background Scenes (WebP, 1280×720)
- `kantin_siang.webp` — Kantin sekolah, siang hari
- `kantin_sepi.webp` — Kantin sepi, pojok
- `kelas_presentasi.webp` — Kelas dengan papan tulis
- `koridor_pagi.webp` — Koridor sekolah, pagi
- `taman_sore.webp` — Taman sekolah, sore hari
- `rumah_kamar.webp` — Kamar tidur remaja

### Character Sprites (WebP, transparent)
- `mc_[emotion]_[state].webp` — Main character (10 emosi × 3 state = 30 sprites)
- `rina_[emotion].webp` — Karakter sahabat perempuan (8 sprites)
- `dika_[emotion].webp` — Karakter sahabat laki-laki (8 sprites)
- `guru_[emotion].webp` — Karakter guru (5 sprites)

### Icons (SVG)
- `choices/` — 20 ikon pilihan
- `emotions/` — 12 ikon emosi
- `ui/` — 30 ikon UI
- `bisindo/` — 8 ikon isyarat umum

### BISINDO Clips (MP4, H.264)
- 50 klip untuk kata/frasa kunci di semua skenario
- Resolusi: 400×400px, durasi 2–4 detik

---

## LAMPIRAN B — Glosarium

| Term | Definisi |
|---|---|
| Node | Unit terkecil cerita — satu adegan |
| Narrative Graph | Peta keseluruhan percabangan cerita |
| Checkpoint | Node khusus tempat AI mengevaluasi pilihan emosi |
| Adaptive Path | Jalur cerita yang ditentukan AI berdasarkan profil emosi |
| Emotion Weight | Nilai numerik seberapa sering suatu kategori emosi dipilih |
| Visual Rhythm | Sistem visual pengganti audio untuk aksesibilitas tunarungu |
| BISINDO | Bahasa Isyarat Indonesia — bahasa isyarat resmi Indonesia |
| Telemetry | Data interaksi anonim yang dikirim ke server untuk analisis |

---

*Dokumen ini adalah blueprint teknis dan konten lengkap untuk pengembangan INA-C Web Edition.*  
*Versi: 2.0.0 | Disiapkan untuk kompetisi LIDM ITDP*
