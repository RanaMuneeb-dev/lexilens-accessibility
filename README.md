# LexiLens — Neuro-Inclusive Reading & Comprehension Studio

> **Built for Hack4Service: AcessHack (Neurodiversity & Accessibility Hackathon)**  
> A zero-backend, local-first reading workspace combining **Visual Sensory Adaptation**, **Gemini Cognitive De-Overload**, and **Synchronized Auditory Playback** for Dyslexia, ADHD, Autism, and Visual/Auditory Processing differences.

---

## 1. Problem Statement

Dense academic paragraphs, ambiguous workplace emails, and bureaucratic policies create compounding barriers for neurodivergent readers:
- **Visual crowding & glare** make high-contrast pure white pages fatiguing and cause line-skipping.
- **Working memory saturation** occurs when multi-clause sentences pack four or more novel concepts without pauses.
- **Implied or idiomatic language** (*"circle back"*, *"move the needle"*, *"no rush, ideally EOD"*) hides real expectations and deadlines.
- **Fragmented tools** force users to juggle separate browser extensions, TTS readers, and AI chat windows—often requiring accounts or cloud tracking.

LexiLens unifies all three layers of support in a single, calm, predictable workspace.

---

## 2. How LexiLens Works

### A. Visual Sensory Engine
- **5 WCAG AAA Sensory Profiles** switched via CSS custom properties (`data-sensory-theme`):
  - `Default Calm` (`#FAF9F6` warm paper)
  - `Dyslexia Relief` (`#F5EEDB` cream tint, wider letter/word spacing, Bionic anchors on)
  - `ADHD Focus` (`#EDF2EE` sage tint, Focus Reading Ruler + 1-Card Pacing Deck on)
  - `Autism Literal` (`#F1F5F9` slate tint, explicit Literal Subtext callouts shown)
  - `Low-Stim Dark` (`#18191B` low-glare charcoal, never harsh `#000000` / `#FFFFFF`)
- **Bionic Anchors:** Bolds the leading ~40% of each word to stabilize eye fixation.
- **Focus Reading Ruler:** Horizontal reading band that tracks mouse movement or `ArrowUp` / `ArrowDown` keys while gently dimming surrounding lines.
- **Typography Studio:** Switch between **Atkinson Hyperlegible**, **Inter**, and **Monospace**, with live controls for font size (`16–26px`), line height (`1.5–2.2`), and letter/word spacing.

### B. Gemini Cognitive De-Overload (`gemini-2.5-flash`)
Using `@google/genai` with structured JSON output (`responseSchema`), LexiLens transforms dense text into:
1. **3-Bullet TL;DR** for immediate big-picture orientation.
2. **3–7 Sequential Micro-Chunks** written in 1–2 short, concrete, active-voice sentences.
3. **Explicit Literal Meanings** translating idioms, sarcasm, and implied expectations into direct language.
4. **Inline Key-Term Definitions** and a **Low-Pressure Self-Check** (optional hints and revealable answers—no timers or scores).

### C. Synchronized Auditory Playback
- Zero-cost browser **Web Speech API** (`window.speechSynthesis`) with `0.75x`, `1.0x`, `1.25x`, and `1.5x` speed controls.
- Hooks `utterance.onboundary` to highlight the exact word being spoken inside both **Full Stream View** and **1-Card Focus Pacing Deck**.

---

## 3. Privacy & Autonomy Architecture

- **100% Local-First:** Zero backend servers, zero analytics, zero login walls.
- **Browser-Only Storage:** Sensory preferences, recent local sessions, and optional BYOK Gemini API keys are stored strictly in `localStorage`.
- **Direct API Calls:** When you supply a Gemini API key, requests go directly from your browser to Google's Gemini API.

---

## 4. Accessibility Compliance

- **WCAG AAA Contrast Palettes:** Every sensory theme is tuned for calm, high-legibility contrast without harsh pure-black-on-pure-white glare.
- **Keyboard-First Navigation:**
  - `B` — Toggle Bionic Anchors
  - `R` — Toggle Focus Reading Ruler (`ArrowUp` / `ArrowDown` moves the band)
  - `F` — Toggle 1-Card Focus Pacing Deck (`ArrowLeft` / `ArrowRight` navigates cards)
- **Touch & Motor Comfort:** All interactive controls use `min-h-[44px]` targets and clear `2px` `:focus-visible` outlines.
- **Motion Safety:** All transitions respect `@media (prefers-reduced-motion: reduce)`.

---

## 5. Local Setup & Testing

```bash
npm install
npm run dev
```

### Testing Immediately (No Setup Required)
1. Open the local dev URL.
2. Click any of the **3 One-Click Demo Presets** (*Dense University Lecture Note*, *Ambiguous Workplace Email*, or *Confusing University / Legal Policy*) to test the full adaptive workflow offline.
3. To adapt your own custom text, click **Add Gemini API Key** in the header (or set `VITE_GEMINI_API_KEY` in `.env.local`) and paste any text into the studio.
