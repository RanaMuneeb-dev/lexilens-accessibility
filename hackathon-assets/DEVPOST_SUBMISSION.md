# Devpost Submission — LexiLens

## Project Name (32 / 60 characters)
`LexiLens — Neuro-Inclusive Reader`

*(Alternative: `LexiLens`)*

## Elevator Pitch (168 / 200 characters)
`A zero-backend, local-first reading studio using Gemini AI, sensory presets, bionic anchors, and synced speech to eliminate reading overload for neurodivergent minds.`

---

## Project Story (Copy-Paste into Devpost "About the project")

## Inspiration
Dense academic paragraphs, ambiguous workplace emails, and bureaucratic policies create compounding barriers for readers with **Dyslexia, ADHD, Autism, and visual/auditory processing differences**. Traditional assistive tools are fragmented: one browser extension changes fonts, another reads text aloud, and generic AI chatbots dump another wall of text while requiring cloud accounts and subscriptions. We wanted to build a single, calm, sensory-adaptive print studio that respects user privacy and adapts *both* the visual surface and the cognitive structure of text at the same time.

## What it does
**LexiLens** is a zero-backend, local-first Multimodal Neuro-Inclusive Reading & Comprehension Studio that combines three layers of support in one workspace:

1. **Visual Sensory Studio:**
   - **5 WCAG AAA Sensory Profiles** (`Default Calm`, `Dyslexia Relief`, `ADHD Focus`, `Autism Literal`, and `Low-Stim Dark`) plus **Irlen pastel surface tints** (`Soft Rose`, `Soft Sky`, `Soft Mint`, `Warm Peach`).
   - **Dyslexia-friendly typography:** Switch between **Atkinson Hyperlegible**, **OpenDyslexic**, **Inter**, and **Monospace**, with live sliders for font size, line height, and letter/word spacing.
   - **Bionic Anchors** (bolding the leading ~40% of each word to stabilize eye fixation) and a keyboard/mouse **Focus Reading Ruler** that dims surrounding lines.
2. **Cognitive De-Overload (Gemini AI):**
   - Accepts pasted text, `.txt`/`.md` files, or **images & PDFs** (via `gemini-2.5-flash` multimodal input) and converts them into a **3-Bullet TL;DR**, **3–7 short micro-chunks**, **inline key-term definitions**, and a **Low-Pressure Self-Check** with optional hints.
   - **Explicit Literal Subtext & Tone/Action Extractor:** Translates corporate idioms, sarcasm, and implied deadlines (e.g., *"no rush, ideally EOD"*) into direct language and an interactive action checklist.
   - **Before vs. After Cognitive Load Meter:** Calculates local readability stats (`words/sentence` and grade level) to show the simplification immediately.
3. **Synchronized Auditory Playback & Export:**
   - Zero-cost **Web Speech API** player with voice selection, `0.75x–1.5x` speed controls, and live word-by-word highlighting synced to both **Full Stream View** and the **1-Card Focus Pacing Deck**.
   - One-click **Copy Markdown** and **Print / Save PDF** with clean print stylesheets, plus **PWA offline installability**.

## How we built it
- **Frontend:** React 19, TypeScript, Vite, and Tailwind CSS v4 (`@tailwindcss/vite`) with `lucide-react` icons.
- **Sensory Architecture:** CSS custom properties switched dynamically via `data-sensory-theme`, paired with `@media (prefers-reduced-motion)` safety, `2px` `:focus-visible` outlines, and `min-h-[44px]` touch targets.
- **AI Engine:** `@google/genai` (`gemini-2.5-flash`) configured with `responseMimeType: "application/json"` and a strict `responseSchema` so every response maps deterministically to typed micro-chunks, literal meanings, tone/urgency analysis, and comprehension checks.
- **Local-First Privacy:** Zero backend servers and zero analytics. Sensory preferences, recent reading sessions, and optional Bring-Your-Own-Key (BYOK) Gemini API keys stay strictly in `localStorage`.
- **Offline Judge Demos:** Three pre-computed presets (Academic Lecture, Ambiguous Workplace Email, and Legal/University Policy) work out-of-the-box in `400ms` with no API key required.

## Challenges we ran into
- **Synchronizing TTS word highlights with Bionic Reading:** Because Bionic Reading splits every word into bold prefix and normal suffix spans, highlighting the exact spoken word during `utterance.onboundary` required tokenizing text with exact character offsets and mapping global speech offsets back to individual micro-chunks in both Full Stream and 1-Card Pacing modes.
- **Preserving WCAG AAA contrast across custom tints:** Ensuring that switching between light, warm cream, cool slate, low-glare dark mode, and custom Irlen pastel tints never produced harsh `#000000`/`#FFFFFF` glare or low-contrast buttons.
- **Enforcing strict zero-slop UI discipline:** Resisting cluttered multi-panel dashboards in favor of a calm, predictable editorial layout with keyboard shortcuts (`B`, `R`, `F`, `ArrowLeft`/`ArrowRight`, `ArrowUp`/`ArrowDown`).

## Accomplishments that we're proud of
- Delivering a complete **zero-backend, privacy-first** accessibility studio that works immediately offline via demo presets and scales to custom text, images, and PDFs with a single Gemini API key.
- Building a unified **Visual + Cognitive + Auditory** pipeline where changing a sensory profile simultaneously adapts colors, typography, bionic anchoring, reading pacing, and literal subtext visibility.
- Achieving clean TypeScript compilation (`tsc -b && vite build`) with zero errors and full keyboard/print/PWA support.

## What we learned
- Accessibility is not a single toggle—different neurodivergent needs sometimes conflict (e.g., Bionic Reading helps some dyslexic readers but can distract autistic readers who prefer clean literal text), which is why **composable sensory profiles** matter.
- Structured JSON schemas (`responseSchema`) in Gemini 2.5 Flash turn open-ended LLM simplification into a reliable UI contract.

## What's next for LexiLens
- **Browser Extension Mode:** Apply LexiLens sensory profiles and Gemini micro-chunking directly on any webpage, Canvas/Blackboard LMS, or Gmail thread.
- **Multi-Language Literal Translation:** Support non-English idioms and ESL academic reading.
- **Custom Profile Sharing:** Export/import `.json` sensory profiles so educators and accessibility offices can pre-configure setups for students.

---

## 60-Second Video Demo Script (Record with `Win + G` / OBS / Loom & Upload to YouTube)

- **0:00 – 0:08 (Hook & Problem):** Show `01-default-calm-lecture.png` (live app). *"Reading dense academic notes or ambiguous workplace emails shouldn't cause cognitive overload. Meet LexiLens—a zero-backend, local-first reading studio built for Dyslexia, ADHD, and Autism."*
- **0:08 – 0:18 (Visual Sensory Studio):** Click **Dyslexia Relief**. *"With one click, LexiLens switches to a warm cream surface, Atkinson Hyperlegible or OpenDyslexic typography, wider spacing, and Bionic Anchors—plus custom Irlen pastel tints like Soft Rose."*
- **0:18 – 0:30 (Cognitive De-Overload & Autism Literal Mode):** Click **Ambiguous Workplace Email** preset. *"Powered by Gemini 2.5 Flash, LexiLens breaks dense text into 2-sentence micro-chunks, extracts tone and hidden deadlines—like translating 'no rush, ideally EOD' into a clear checklist—and measures the cognitive load reduction."*
- **0:30 – 0:42 (ADHD Focus & Reading Ruler):** Click **ADHD Focus** and toggle **Focus Ruler**. *"For ADHD and executive function support, 1-Card Focus Pacing shows one chunk at a time with keyboard navigation, while the Focus Reading Ruler dims surrounding lines."*
- **0:42 – 0:52 (Auditory Sync & Self-Check):** Click **Read Aloud** in the SpeechBar and expand **Show Hint / Reveal Answer**. *"Built-in Web Speech TTS highlights every spoken word live, paired with a zero-pressure self-check and one-click Markdown or PDF export."*
- **0:52 – 1:00 (Privacy & Outro):** Open **Add Gemini API Key** modal. *"100% local-first privacy—no accounts, no tracking. Try LexiLens today."*

---

## Built With (Devpost Tags)
- `react`
- `typescript`
- `vite`
- `tailwindcss`
- `google-gemini` (`@google/genai` — `gemini-2.5-flash`)
- `web-speech-api`
- `lucide-react`
- `css3` (CSS Custom Properties & WCAG AAA Themes)
- `pwa` (Web App Manifest & Service Worker)

---

## Image Gallery Captions (~50 Words Each)

1. **`01_default_calm.png` — Default Calm Workspace**  
   LexiLens opens in a calm, warm-paper editorial layout designed to eliminate visual overload. The header highlights 100% local-first privacy and optional BYOK Gemini API setup, while the Sensory Studio and Input Panel offer five neuro-inclusive presets, typography sliders, file uploads, and three one-click offline demos.

2. **`02_dyslexia_relief.png` — Dyslexia Relief & Bionic Anchors**  
   Selecting the Dyslexia Relief profile switches to a warm cream surface with wider letter and word spacing to reduce visual crowding. Bionic Anchors bold the leading characters of each word for faster eye fixation, while Gemini breaks dense neuroscience lecture notes into two-sentence micro-chunks with inline key-term definitions.

3. **`03_adhd_focus_deck.png` — ADHD Focus & 1-Card Pacing Deck**  
   ADHD Focus activates a calming sage-green palette and switches from a full page to the 1-Card Focus Pacing Deck. Displaying one micro-chunk at a time with a clear progress bar and large Previous/Next controls reduces executive-function overwhelm and supports distraction-free keyboard navigation (`ArrowLeft` / `ArrowRight`).

4. **`04_focus_ruler_on.png` — Focus Reading Ruler Overlay**  
   Pressing `R` or toggling Focus Ruler activates a horizontal reading guide that tracks mouse movement or `ArrowUp`/`ArrowDown` keys. By gently dimming surrounding lines outside the active reading band, it prevents line-skipping and helps readers with visual processing differences stay anchored on the current sentence.

5. **`05_autism_literal_workplace.png` — Autism Literal Mode & Action Checklist**  
   Autism Literal mode uses a crisp slate palette and surfaces explicit Literal Meaning callouts alongside a Tone & Action-Items Check card. Ambiguous corporate phrases like "no rush, ideally EOD" are translated into clear deadlines and interactive checklist tasks so implied workplace expectations are never missed.

6. **`06_low_stim_dark_self_check.png` — Low-Stim Dark & Self-Check**  
   Low-Stim Dark replaces harsh pure-black-and-white contrast with a gentle charcoal surface for light-sensitive readers. Shown here on a dense university accommodation policy, the Low-Pressure Self-Check lets learners reveal optional hints and answers at their own pace with zero timers, scores, or performance anxiety.

7. **`07_soft_rose_opendyslexic_speechbar.png` — Irlen Tints, OpenDyslexic & Auditory Sync**  
   Readers can customize Irlen pastel surface tints such as Soft Rose and switch typefaces to OpenDyslexic or Atkinson Hyperlegible. Below, the Auditory Sync Player uses the browser Web Speech API with system voice selection, `0.75x–1.5x` speed controls, and live word-by-word highlighting synced to the text.

8. **`08_gemini_api_key_modal.png` — 100% Local-First BYOK Privacy Modal**  
   LexiLens runs with zero backend servers, analytics, or login walls. While all three demo presets work offline immediately, users can optionally save their own Gemini API key directly in browser `localStorage` via this accessible modal to adapt custom pasted text, images, or PDF documents.

