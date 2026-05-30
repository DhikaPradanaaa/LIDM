# INA-C — AI Image Generation Style Guide
## Panduan Konsistensi Visual untuk Semua Aset Ilustrasi

**Versi:** 1.0 | **Proyek:** INA-C Visual Novel | **Target Pengguna:** Remaja Tunarungu SLB-B, usia 13–18 tahun

---

## BAGIAN 1 — CORE STYLE DNA
### Kunci: Satu Deskripsi yang Harus Selalu Ada di Setiap Prompt

Tempelkan **Base Style Token** ini di AWAL setiap prompt:

```
[BASE STYLE TOKEN]
2D digital illustration, soft semi-flat art style, warm friendly aesthetic,
clean outlines with subtle weight variation, pastel-to-vibrant color palette,
Indonesian teenage characters, school setting, emotionally expressive faces,
no text in image, inclusive and accessible visual design, ages 13-18,
slightly rounded shapes for approachability, consistent anime-adjacent but
not fully anime — closer to modern Indonesian children's book illustration
meets webtoon style.
```

> **Mengapa style ini?**
> Semi-flat dengan outline jelas → mudah dibaca tanpa detail berlebih (ramah untuk siswa dengan fokus visual tinggi). Rounded shapes → tidak intimidatif. Ekspresif → komunikasi emosi tanpa audio.

---

## BAGIAN 2 — PALET WARNA RESMI

AI image generator harus menggunakan palet ini secara konsisten. Sebutkan nama warnanya di prompt.

### 2.1 Warna Brand Utama
| Nama | Hex | Cara Menyebut di Prompt |
|---|---|---|
| Primary Purple | `#6C63FF` | "warm purple", "violet purple" |
| Light Purple | `#A29BFE` | "soft lavender", "light violet" |
| Dark Purple | `#4C46B2` | "deep indigo purple" |

### 2.2 Warna Emosi (Emotion Color Language)
Setiap emosi **wajib** menggunakan warna yang sama di semua gambar:

| Emosi | Warna | Hex | Prompt Keyword |
|---|---|---|---|
| Senang / Joy | Kuning Cerah | `#FFD93D` | "sunny yellow", "bright golden yellow" |
| Sedih / Sad | Biru Muda | `#74B9FF` | "soft sky blue", "light cornflower blue" |
| Marah / Anger | Merah Karang | `#FF6B6B` | "coral red", "warm red" |
| Takut / Fear | Lavender | `#A29BFE` | "pale lavender", "muted violet" |
| Kaget / Surprise | Pink | `#FD79A8` | "bubblegum pink", "rose pink" |
| Netral | Abu | `#B2BEC3` | "cool gray", "light slate gray" |
| Tenang / Calm | Hijau Mint | `#55EFC4` | "mint green", "soft teal green" |
| Bingung / Confused | Oranye Muda | `#FDCB6E` | "warm peach orange", "soft amber" |

### 2.3 Warna Latar Game
| Konteks | Warna | Hex | Prompt Keyword |
|---|---|---|---|
| Background gelap (malam/interior) | Navy Gelap | `#1A1A2E` | "deep navy dark background" |
| Panel UI | Biru Tua | `#16213E` | "dark navy blue panel" |
| Dialog box | Semi-transparan gelap | — | "dark semi-transparent overlay, frosted glass effect" |

---

## BAGIAN 3 — KARAKTER (CHARACTER SPRITES)

### 3.1 Spesifikasi Umum Semua Karakter
```
[CHARACTER BASE]
Full body character sprite, transparent background,
2D semi-flat illustration style, clean outline art,
Indonesian teenage school student appearance,
school uniform: white shirt with dark trousers or skirt (Indonesian SLB style),
soft expressive facial features, ages 13-18,
vertical format portrait orientation (character height fills frame),
no background, isolated character only.
```

### 3.2 Karakter: Main Character (MC) — Dapat Dipilih Player
MC hadir dalam **2 versi gender** dan **10 ekspresi emosi**.

**Base Prompt MC (Perempuan):**
```
Indonesian teenage girl, age 15-16, medium brown skin tone,
black hair in low ponytail or bun, warm friendly face,
wearing white school uniform shirt and dark navy skirt,
simple small earrings optional, soft expressive eyes,
slightly rounded face, welcoming and approachable appearance.
[BASE STYLE TOKEN]
```

**Base Prompt MC (Laki-laki):**
```
Indonesian teenage boy, age 15-16, medium brown skin tone,
short neat black hair, warm friendly face,
wearing white school uniform shirt and dark navy trousers,
soft expressive eyes, slightly rounded face,
approachable and calm appearance.
[BASE STYLE TOKEN]
```

**Ekspresi yang Dibutuhkan (tambahkan ke prompt di atas):**
| Kode File | Ekspresi | Tambahan Prompt |
|---|---|---|
| `mc_joy_idle` | Senang | "big warm smile, eyes curved happy, slightly raised cheeks, sunny yellow light glow on face" |
| `mc_sad_idle` | Sedih | "downcast eyes, slight frown, soft expression of sadness, light blue tint on face shadows" |
| `mc_angry_idle` | Marah | "furrowed brows, pressed lips, tense jaw, coral red light tint, frustrated but controlled expression" |
| `mc_confused_idle` | Bingung | "tilted head slightly, one eyebrow raised, mouth slightly open, warm amber light" |
| `mc_fear_idle` | Takut | "wide eyes, slightly raised shoulders, pale lavender light tint, defensive posture" |
| `mc_calm_idle` | Tenang | "gentle closed-eye smile, relaxed shoulders, mint green light tint, peaceful expression" |
| `mc_surprised_idle` | Kaget | "wide open eyes, O-shaped mouth, rose pink light tint, hands slightly up" |
| `mc_neutral_idle` | Netral | "relaxed face, closed mouth slight smile, cool gray neutral lighting" |
| `mc_thinking_idle` | Berpikir | "index finger on chin, eyes looking up-right, soft amber thinking expression" |
| `mc_proud_idle` | Bangga | "confident smile, chest slightly out, golden yellow warm glow, bright eyes" |

### 3.3 Karakter: Rina (Sahabat Perempuan)
```
Indonesian teenage girl named Rina, age 15, slightly lighter brown skin tone,
short wavy black hair with side clips or headband,
cheerful and energetic personality visible in posture,
wearing white school uniform shirt and dark skirt,
slightly rounder face than MC, always looks friendly and bubbly.
[BASE STYLE TOKEN]
```

**Ekspresi Rina:** happy, sad, surprised, angry, shy, excited, worried, neutral (8 sprites)

### 3.4 Karakter: Dika (Sahabat Laki-laki, Juga Tunarungu)
```
Indonesian teenage boy named Dika, age 16, medium-dark brown skin tone,
short straight black hair, slightly messy casual style,
easygoing and calm personality, wearing white uniform shirt and dark trousers,
slightly taller build than MC, reliable and warm expression.
[BASE STYLE TOKEN]
```

**Catatan penting:** Dika adalah karakter tunarungu — boleh ditampilkan dengan **hearing aid** (alat bantu dengar) yang kecil dan natural di telinga, tidak berlebihan.

**Ekspresi Dika:** happy, sad, angry, confused, ashamed, calm, surprised, neutral (8 sprites)

### 3.5 Karakter: Guru
```
Indonesian female teacher, age 35-45, warm motherly appearance,
medium brown skin tone, black hair tied back neatly,
wearing batik blouse or professional teacher attire,
kind patient expression, Indonesian educator look,
slightly plump and approachable figure.
[BASE STYLE TOKEN]
```

**Ekspresi Guru:** warm/welcoming, concerned/worried, proud, neutral, surprised (5 sprites)

### 3.6 Kelompok Teman (Background Group Character)
```
Small group of 3 Indonesian teenage students chatting,
various skin tones representing Indonesia's diversity,
school uniforms, laughing or talking naturally,
slightly blurred or lower opacity for background use,
dynamic group pose, friendly social interaction.
[BASE STYLE TOKEN]
```

---

## BAGIAN 4 — BACKGROUND SCENES

### 4.1 Spesifikasi Umum Background
```
[BACKGROUND BASE]
2D digital painted background, horizontal landscape format 16:9,
Indonesian school setting, warm natural lighting,
semi-realistic background with illustrated feel (not photorealistic),
soft depth of field with foreground elements slightly blurred,
vibrant but not oversaturated colors, Indonesian school architecture style,
no characters in frame (background only), clean and uncluttered composition.
```

### 4.2 Daftar Background Scenes

**BG-01: Kantin Siang (`kantin_siang.webp`)**
```
Indonesian school cafeteria daytime, long tables with plastic chairs,
students eating in background (silhouettes only, no detail),
warm golden sunlight coming through windows,
food stalls visible on one side, tiled floor,
busy but cheerful atmosphere, yellow-orange warm color tone.
[BACKGROUND BASE]
```

**BG-02: Kantin Sepi (`kantin_sepi.webp`)**
```
Indonesian school cafeteria, quiet corner, mostly empty,
one or two empty tables, dim afternoon light,
slightly lonely atmosphere, cool blue-gray shadow areas,
same location as BG-01 but less crowded, melancholic yet safe feeling.
[BACKGROUND BASE]
```

**BG-03: Kelas Presentasi (`kelas_presentasi.webp`)**
```
Indonesian junior high school classroom, front view from near the teacher's desk,
green or white chalkboard/whiteboard at back,
rows of student desks visible, natural daylight from windows on left side,
Indonesian school aesthetic: simple, clean, familiar,
slightly warm white-yellow lighting, educational posters on walls (no readable text).
[BACKGROUND BASE]
```

**BG-04: Koridor Pagi (`koridor_pagi.webp`)**
```
Indonesian school hallway corridor, morning, lockers or notice boards on walls,
long perspective corridor view, morning sunlight streaming in from end of hall,
cool morning blue-white light mixed with warm orange sunrise tones,
few backpacks or school items visible, quiet but energetic morning mood.
[BACKGROUND BASE]
```

**BG-05: Taman Sore (`taman_sore.webp`)**
```
Indonesian school garden courtyard, late afternoon golden hour,
small trees and grass area, some benches, school building visible in background,
warm orange-golden sunset tones, long shadow effects,
peaceful and winding-down-the-day atmosphere,
Indonesian tropical plants visible.
[BACKGROUND BASE]
```

**BG-06: Kamar Tidur Remaja (`rumah_kamar.webp`)**
```
Indonesian teenage bedroom, evening, cozy and personal space,
simple furniture: single bed with colorful pillow, study desk with lamp,
school bag and books visible, posters or small decorations on wall (no text),
warm indoor lamp light, purple and blue evening tones from window,
safe and private personal atmosphere.
[BACKGROUND BASE]
```

**BG-07: Gerbang Sekolah (`gerbang_sekolah.webp`)**
```
Indonesian school entrance gate, morning, iconic school gate style,
school name plate on gate (but no readable text, blurred),
trees lining the path, morning light, students arriving in background (silhouettes),
hopeful and new-beginning atmosphere, blue-white morning light.
[BACKGROUND BASE]
```

**BG-08: Sunset Sekolah (`sunset_school.webp`) — Ending Scene**
```
Indonesian school building exterior at golden sunset,
dramatic warm orange-pink-purple sunset sky,
school building silhouette in foreground,
emotional and reflective atmosphere,
end-of-day feeling, cinematic color grading,
beautiful but bittersweet mood.
[BACKGROUND BASE]
```

---

## BAGIAN 5 — IKON & UI ELEMENTS

### 5.1 Style Ikon
```
[ICON BASE]
Flat icon, single concept, 512x512 canvas, transparent background,
bold clean lines, rounded corners and edges,
single color or duotone color scheme, no gradients,
simple and instantly recognizable, accessible icon design,
friendly and non-threatening visual style.
```

### 5.2 Ikon Pilihan (Choice Icons) — 20 Ikon

| ID | Konsep | Prompt (tambah [ICON BASE]) |
|---|---|---|
| `walk_away` | Pergi sendiri | "person walking away silhouette, back view, soft blue color" |
| `look_around` | Perhatikan dulu | "eye with magnifying glass, observing icon, amber orange color" |
| `tap_shoulder` | Gabung ngobrol | "hand gently tapping shoulder, warm green color, friendly gesture" |
| `send_message` | Kirim pesan | "speech bubble with arrow, speech/message icon, purple color" |
| `ignore` | Abaikan | "X mark over speech bubble, red coral color" |
| `wait` | Tunggu | "clock with pause symbol, soft yellow color" |
| `run_away` | Lari/kabur | "running figure silhouette, quick motion lines, blue color" |
| `confront` | Hadapi | "two figures facing each other, bold stance, red-orange color" |
| `apologize` | Minta maaf | "two hands clasped together, warm peach color, peace gesture" |
| `write_note` | Tulis catatan | "pencil writing on paper, teal color" |
| `use_gesture` | Pakai isyarat | "hand making sign language gesture, purple color" |
| `ask_teacher` | Tanya guru | "graduation hat with question mark, safe blue color" |
| `stay_silent` | Diam | "lips sealed with line, soft gray color" |
| `share_feeling` | Bagikan perasaan | "heart being shared/offered, warm pink color" |
| `deep_breath` | Tarik napas | "lungs or nose with air waves, calm mint color" |
| `count_down` | Hitung mundur | "number 3-2-1 countdown, cool purple color" |
| `journal_write` | Tulis jurnal | "open book with pen, warm yellow color" |
| `hug_self` | Peluk diri | "person hugging themselves, self-care icon, soft lavender color" |
| `look_phone` | Lihat HP | "smartphone icon with notification bubble, neutral gray color" |
| `group_join` | Gabung grup | "circle of 3 figures, community icon, warm green color" |

### 5.3 Ikon Emosi (Emotion Icons) — 12 Ikon
```
[EMOTION ICON BASE]
Circular icon, expressive face or abstract emotion symbol,
512x512, transparent background, bold friendly design,
emotion color from INA-C palette (see Section 2.2),
rounded and friendly style, no text, instantly readable emotion.
```

| Emosi | Warna | Prompt |
|---|---|---|
| Senang | `#FFD93D` | "happy smiley face with big eyes, sunny yellow circle background" |
| Sedih | `#74B9FF` | "sad face with teardrop, downturned mouth, soft blue circle" |
| Marah | `#FF6B6B` | "angry face with furrowed brows, steam lines, coral red circle" |
| Takut | `#A29BFE` | "scared face with wide eyes, lavender circle, hiding posture" |
| Kaget | `#FD79A8` | "surprised face with O-mouth, rose pink circle, exclamation marks" |
| Netral | `#B2BEC3` | "blank calm face, neutral expression, gray circle" |
| Tenang | `#55EFC4` | "peaceful face with gentle smile, mint green circle, leaf or wave motif" |
| Bingung | `#FDCB6E` | "confused face with tilted head, question marks, amber orange circle" |
| Malu | `#FD79A8` | "blushing face, rosy cheeks, looking away, pink circle" |
| Bangga | `#FFD93D` | "confident face with star or sparkle, golden yellow circle" |
| Kesepian | `#74B9FF` | "lonely figure or sad face in empty space, blue tones" |
| Lega | `#55EFC4` | "relieved face with exhale lines, mint green circle, relaxed expression" |

---

## BAGIAN 6 — SCENE ILUSTRASI KHUSUS

### 6.1 Illustration: Emotion Wheel (Post-Scenario Reflection)
```
Circular emotion wheel diagram illustration,
8 sections like a pie chart, each section a different color from INA-C emotion palette
(yellow, blue, red, lavender, pink, gray, mint, amber),
each section has a small simple face icon,
clean flat design, no text labels in image,
soft glow effect on the wheel, dark navy background behind it,
professional educational tool aesthetic.
[BASE STYLE TOKEN]
```

### 6.2 Illustration: BISINDO Panel Overlay
```
Rounded rectangle panel with soft frosted glass effect,
dark semi-transparent navy background,
Indonesian sign language hand gesture illustration inside,
hands with warm brown skin tone,
clean and clear hand position showing a single sign,
simple and educational illustration style,
purple border glow effect around panel.
[BASE STYLE TOKEN]
```

### 6.3 Illustration: Emotion Orb (AI Checkpoint Loading)
```
Glowing magical orb floating in space,
orb contains swirling blend of INA-C emotion colors (yellow, blue, pink, mint, lavender),
deep navy dark background with subtle stars or particles,
mystical but friendly appearance, not scary,
soft pulsing glow effect aesthetic,
rounded perfect sphere shape.
[BASE STYLE TOKEN]
```

### 6.4 Illustration: Loading / Transition Screen
```
Abstract smooth gradient background,
soft floating geometric shapes (circles, rounded rectangles),
INA-C brand purple as dominant color,
calming and smooth aesthetic,
Indonesian school motif optional (subtle batik-inspired pattern in corner),
no characters, purely decorative transition visual.
[BASE STYLE TOKEN]
```

---

## BAGIAN 7 — ATURAN AKSESIBILITAS VISUAL

Karena target pengguna adalah **siswa tunarungu dan difabel**, semua gambar HARUS memenuhi:

### 7.1 Wajib Ada
- ✅ **Ekspresi wajah yang sangat jelas dan mudah dibaca** — tidak ambigu
- ✅ **Kontras warna yang tinggi** antara karakter dan background
- ✅ **Bahasa tubuh (body language) yang konsisten** dengan emosi yang ditunjukkan
- ✅ **Outline/border yang tegas** sehingga karakter tidak menyatu dengan background
- ✅ **Ukuran elemen UI yang besar** — tombol dan ikon minimal 48×48px visual equivalent

### 7.2 Hindari
- ❌ Ekspresi wajah yang ambigu atau terlalu halus (subtle)
- ❌ Terlalu banyak elemen visual dalam satu gambar (busy/cluttered)
- ❌ Warna yang hampir sama antara karakter dan background
- ❌ Teks atau tulisan di dalam gambar ilustrasi
- ❌ Gambar yang bisa menakutkan atau memicu trauma (konten gelap, gore, dll)
- ❌ Stereotip negatif tentang disabilitas

### 7.3 Representasi Disabilitas
- Karakter Dika dapat ditampilkan dengan **hearing aid kecil** — gambarkan sebagai hal yang normal dan keren, bukan sebagai "label disabilitas"
- Hindari ekspresi kasihan atau helpless pada karakter difabel
- Semua karakter difabel digambarkan **capable, confident, dan berdaya**

---

## BAGIAN 8 — CONTOH PROMPT LENGKAP SIAP PAKAI

### Contoh 1: MC Perempuan Ekspresi Senang
```
2D digital illustration, soft semi-flat art style, warm friendly aesthetic,
clean outlines with subtle weight variation, Indonesian teenage characters,
school setting, emotionally expressive faces, no text in image,
slightly rounded shapes for approachability, consistent webtoon-adjacent style.

Indonesian teenage girl, age 15-16, medium brown skin tone,
black hair in low ponytail, warm friendly face,
wearing white school uniform shirt and dark navy skirt,
big warm smile, eyes curved happy, slightly raised cheeks,
sunny yellow soft glow on face and background,
full body character sprite, transparent background,
vertical portrait orientation.
```

### Contoh 2: Background Kantin Siang
```
2D digital painted background, horizontal landscape format 16:9,
Indonesian school cafeteria daytime, long tables with plastic chairs,
students eating in background as silhouettes only,
warm golden sunlight coming through windows,
food stalls visible on one side, tiled floor,
busy but cheerful atmosphere, yellow-orange warm color tone,
semi-realistic background with illustrated feel,
no main characters in frame, clean composition,
Indonesian school architecture style, no text visible.
```

### Contoh 3: Ikon Pilihan "Gabung Ngobrol"
```
Flat icon design, single concept, transparent background,
bold clean lines, rounded corners and edges,
hand gently tapping a shoulder from behind,
warm mint green (#55EFC4) as primary color,
friendly welcoming gesture, simple and instantly recognizable,
512x512 canvas, no text, accessible icon design.
```

### Contoh 4: Scene Skenario — Koridor Sekolah + Karakter Dika Marah
```
[Untuk dirender terpisah lalu digabung dalam game engine]

BACKGROUND:
Indonesian school hallway corridor, morning, notice boards on walls,
long perspective corridor view, morning sunlight streaming from end of hall,
cool morning blue-white light, quiet atmosphere, no characters.
2D digital painted background, 16:9, illustrated feel.

CHARACTER (terpisah):
Indonesian teenage boy age 16 named Dika, medium-dark brown skin tone,
short straight slightly messy black hair, small hearing aid on right ear,
furrowed brows, pressed lips, tense jaw expression — frustrated but controlled anger,
coral red (#FF6B6B) warm light tint on face,
white school uniform shirt and dark navy trousers,
full body sprite, transparent background, 2D semi-flat style.
```

---

## BAGIAN 9 — CHECKLIST KONSISTENSI

Sebelum menggunakan gambar yang dihasilkan, cek:

**Karakter:**
- [ ] Warna kulit konsisten dengan karakter yang sama di gambar lain
- [ ] Seragam sekolah sesuai deskripsi (putih + gelap)
- [ ] Ekspresi wajah jelas dan sesuai emosi yang dimaksud
- [ ] Gaya outline/art style konsisten (tidak tiba-tiba realistis)
- [ ] Background transparan untuk sprite karakter

**Background:**
- [ ] Format 16:9 landscape
- [ ] Tidak ada karakter utama di dalamnya
- [ ] Tidak ada teks yang terbaca
- [ ] Tone warna sesuai waktu dan suasana scene

**Ikon:**
- [ ] Background transparan
- [ ] Konsep mudah dipahami dalam 1 detik
- [ ] Warna sesuai palet emosi INA-C
- [ ] Gaya flat/semi-flat konsisten

**Aksesibilitas:**
- [ ] Ekspresi tidak ambigu
- [ ] Kontras warna cukup
- [ ] Tidak ada konten menakutkan atau tidak pantas
- [ ] Karakter difabel digambarkan berdaya (tidak pasif/kasihan)

---

## BAGIAN 10 — TOOLS & REKOMENDASI AI IMAGE GENERATOR

| Tool | Keunggulan untuk INA-C | Catatan |
|---|---|---|
| **Midjourney v6** | Konsistensi style sangat baik, bisa character reference | Gunakan `--style raw` untuk karakter flat |
| **Adobe Firefly** | Ramah lisensi komersial, aman untuk aset edukasi | Bagus untuk background |
| **Stable Diffusion (SDXL)** | Gratis, bisa fine-tune untuk konsistensi karakter | Perlu setup lebih teknis |
| **DALL-E 3** | Ikuti instruksi prompt dengan baik | Kadang terlalu realistis |
| **Leonardo AI** | Bisa simpan "Image Style" untuk konsistensi | Recommended untuk batch produksi |

**Tips Konsistensi Karakter Lintas Gambar:**
- Gunakan fitur **Character Reference** (Midjourney) atau **Image Prompt** untuk menjaga konsistensi wajah
- Simpan gambar referensi pertama yang berhasil sebagai **master reference**
- Selalu sertakan deskripsi warna kulit, warna rambut, dan detail khas karakter di setiap prompt
- Gunakan **seed number yang sama** jika tool mendukung (untuk variasi emosi dari karakter yang sama)

---

*Style Guide ini adalah dokumen hidup — update sesuai feedback pengujian dengan siswa SLB-B.*
*INA-C Visual Novel | Blueprint v2.0.0 | Kompetisi LIDM ITDP*
