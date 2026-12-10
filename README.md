# God of Content — Instagram Reel Advertisement

A conversion-focused, 15-second (`450 frames @ 30 FPS`) vertical **9:16 (`1080 × 1920 px`)** Instagram Reel advertisement for [God of Content](https://godofcontent.com/), built with **React**, **TypeScript**, and **Remotion**.

---

## Campaign Overview & Creative Strategy

- **Brand:** God of Content (`https://godofcontent.com/`)
- **Campaign Objective:** Drive qualified website visits and encourage product exploration among business owners managing their own social media content.
- **Target Audience:** Small and medium business owners, startup founders, and entrepreneurs.
- **Core Pain Point:** Business owners spend excessive time figuring out what to publish, writing captions, and maintaining consistent social media content.
- **Core Message:** *Run your business, not a content department.*
- **Visual Consistency:** Derived directly from the approved `04 — Instagram Feed Ad — Master Final` (`./reference-ad.png`), preserving its warm off-white palette (`#F8F5F2`, `#F3E9E5`), brand accents (`#17141F`, `#D32138`, `#F97A16`), `Inter` typography (`400`–`800`), and official supplied logo (`./logo.png`).

### Storyboard & Timing (`30 FPS`)

| Scene | Time | Frames | Duration | Visual & Motion Direction |
| :--- | :--- | :--- | :--- | :--- |
| **01 — Hook** | `0.0s – 3.0s` | `0 – 90` | `90 frames (3.0s)` | Official logo + `BUILT FOR BUSINESS OWNERS` badge in upper safe zone; staggered masked reveals for *"Run your business. Not a content department."* |
| **02 — The Daily Chaos** | `3.0s – 6.0s` | `90 – 180` | `90 frames (3.0s)` | `THE DAILY CHAOS` container with three spring-animated floating cards entering from left, right, and bottom with subtle rotation |
| **03 — Transformation** | `6.0s – 10.0s` | `180 – 300` | `120 frames (4.0s)` | *"From chaos to clarity."* morphing scattered cards through an orange-to-red gradient orb into a conceptual `Content Calendar` (`MON`, `WED`, `FRI`) |
| **04 — Benefit & CTA** | `10.0s – 15.0s` | `300 – 450` | `150 frames (5.0s)` | Staggered benefits, payoff headline (*"Less content chaos. More business focus."*), and **`Start for free →`** CTA visible for `2.53s` (`frames 374–450`) |

---

## Visual Previews

| Approved Static Reference (`reference-ad.png`) | Rendered Reel Cover (`output/God-of-Content-Reel-Cover.png`) |
| :---: | :---: |
| <img src="./reference-ad.png" alt="Instagram Feed Ad Master Final Reference" width="320" /> | <img src="./output/God-of-Content-Reel-Cover.png" alt="God of Content Reel Cover Frame" width="220" /> |

- **Final Rendered Video:** [God-of-Content-Instagram-Reel-Final.mp4](./output/God-of-Content-Instagram-Reel-Final.mp4)

---

## Technical Specifications

- **Resolution:** `1080 × 1920 px` (`9:16` vertical)
- **Frame Rate:** `30 FPS`
- **Duration:** `15.0 seconds` (`450 frames`)
- **Format / Codecs:** `MP4` (`H.264` video, `AAC` audio, `yuv420p` standard SDR)
- **Safe Zones:** `top: 220px`, `bottom: 360px`, `left: 84px`, `right: 112px`

---

## Installation & Rendering Commands

### 1. Install Dependencies

```bash
npm install
```

### 2. Preview in Remotion Studio

```bash
npm run studio
```

Open Remotion Studio in your browser and preview at ~360px width to verify mobile readability and Instagram Reels safe zones.

### 3. Typecheck

```bash
npm run typecheck
```

### 4. Render Cover Image & Final MP4

```bash
# Regenerate the original programmatic audio bed (optional)
npm run audio

# Render the cover image
npm run render:cover

# Render the final 1080x1920 MP4
npm run render
```

---

## Reusable AI Workflow & Adaptation

This repository includes a modular, reusable creative pipeline for adapting this Reel architecture to other brands:

- **Reusable Agent Skill:** [skills/creative-campaign/SKILL.md](./skills/creative-campaign/SKILL.md)
- **Campaign Input Template:** [templates/campaign-input.template.json](./templates/campaign-input.template.json)
- **Workflow Playbook:** [REUSABLE_CREATIVE_WORKFLOW.md](./REUSABLE_CREATIVE_WORKFLOW.md)
- **Design Rationale:** [DESIGN_RATIONALE.md](./DESIGN_RATIONALE.md)
- **Prompt & QA Log:** [PROMPTS_USED.md](./PROMPTS_USED.md)

To adapt for another brand:
1. Plan the new brand's palette, audience, and storyboard copy using [templates/campaign-input.template.json](./templates/campaign-input.template.json).
2. Replace `./public/assets/logo.png` with the new brand's official logo.
3. Update [src/config/brand.ts](./src/config/brand.ts) and [src/config/campaign.ts](./src/config/campaign.ts).
4. Adjust SFX timings in [scripts/generate-audio.mjs](./scripts/generate-audio.mjs) if scene durations change, then run `npm run audio`.
5. Run `npm run typecheck`, inspect preview stills, and render with `npm run render:cover && npm run render`.

---

## Project Structure

```text
├── output/
│   ├── God-of-Content-Instagram-Reel-Final.mp4
│   └── God-of-Content-Reel-Cover.png
├── public/assets/
│   ├── audio-bed.wav             # Programmatically synthesized 44.1kHz stereo WAV
│   ├── logo.png                  # Official God of Content brand logo
│   └── reference-feed-ad.png     # Master Final Instagram Feed Ad reference
├── scripts/
│   └── generate-audio.mjs        # Deterministic audio & SFX synthesizer
├── skills/
│   └── creative-campaign/
│       └── SKILL.md              # Reusable AI creative campaign skill
├── src/
│   ├── components/               # BrandHeader, MaskedText, ReelShell
│   ├── config/                   # brand.ts, campaign.ts
│   ├── scenes/                   # HookScene, ChaosScene, TransformationScene, CTAScene
│   ├── utils/                    # animations.ts (springs, cubic-bezier easing, scene exits)
│   ├── GodOfContentReel.tsx      # Main composition + Inter Google Font + audio
│   ├── Root.tsx                  # Remotion composition registration
│   └── index.ts                  # Remotion entry point
├── templates/
│   └── campaign-input.template.json
├── DESIGN_RATIONALE.md
├── PROMPTS_USED.md
├── REUSABLE_CREATIVE_WORKFLOW.md
├── remotion.config.ts
├── tsconfig.json
└── package.json
```

## Audio Attribution

All audio in `./public/assets/audio-bed.wav` is **original and programmatically synthesized** via [scripts/generate-audio.mjs](./scripts/generate-audio.mjs) (no copyrighted commercial music or third-party unlicensed audio assets). The advertisement remains fully understandable with sound muted.
