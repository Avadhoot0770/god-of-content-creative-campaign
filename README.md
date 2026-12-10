# God of Content — Instagram Reel Advertisement

A conversion-focused, 15-second (`450 frames @ 30 FPS`) vertical **9:16 (`1080 × 1920 px`)** Instagram Reel advertisement for [God of Content](https://godofcontent.com/), built with **React**, **TypeScript**, and **Remotion**.

---

## Project Overview & Campaign Objective

- **Brand:** God of Content (`godofcontent.com`)
- **Campaign Objective:** Drive qualified website visits and encourage product exploration for business owners managing their own social media content.
- **Target Audience:** Small and medium business owners, startup founders, and entrepreneurs.
- **Core Message:** *Run your business, not a content department.*
- **Visual Reference:** Styled after `04 — Instagram Feed Ad — Master Final` (`reference-ad.png`), preserving the brand palette (`#17141F`, `#D32138`, `#F97A16`, `#F8F5F2`, `#F3E9E5`, `#443E4A`, `#FFFFFF`), `Inter` typography (`400`–`800`), and official logo (`logo.png`).

### Storyboard & Timing (`30 FPS`)

| Scene | Time | Frames | Duration | Focus |
| :--- | :--- | :--- | :--- | :--- |
| **01 — Hook** | `0.0s – 3.0s` | `0 – 90` | `90 frames (3.0s)` | Scroll-stopping contrast headline & brand anchor |
| **02 — The Daily Chaos** | `3.0s – 6.0s` | `90 – 180` | `90 frames (3.0s)` | Three floating pain-point cards with spring disorder |
| **03 — Transformation** | `6.0s – 10.0s` | `180 – 300` | `120 frames (4.0s)` | Chaos-to-clarity morph into conceptual Content Calendar |
| **04 — Benefit & CTA** | `10.0s – 15.0s` | `300 – 450` | `150 frames (5.0s)` | Staggered benefits, payoff headline & `Start for free →` CTA |

---

## Final Deliverables

- `output/God-of-Content-Instagram-Reel-Final.mp4` — Final `1080 × 1920`, `30 FPS`, `15.0s` (`450 frames`), `H.264` + `AAC`, standard SDR (`yuv420p`)
- `output/God-of-Content-Reel-Cover.png` — High-resolution `1080 × 1920` Reel cover frame (frame 55)
- `reference-ad.png` & `logo.png` — Original reference Instagram Feed Ad and official brand logo
- `SKILL.md` — Reusable AI creative generation skill specification
- `templates/campaign-input.template.json` — Configurable campaign input template with example values
- `REUSABLE_CREATIVE_WORKFLOW.md` — Step-by-step playbook for adapting this workflow to another brand
- `DESIGN_RATIONALE.md` — Creative strategy, safe-zone, visual transformation, and CTA rationale
- `PROMPTS_USED.md` — Accurate log of the prompt and AI-assisted development steps

---

## Setup & Preview Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Launch Remotion Studio (Interactive Preview)

```bash
npm run studio
```

Open the Remotion Studio URL in your browser and set the preview width to ~360px to verify mobile readability and Instagram Reels safe zones.

### 3. Typecheck

```bash
npm run typecheck
```

### 4. Render Cover Image & Final MP4

```bash
# Regenerate the programmatic audio bed (optional)
npm run audio

# Render the cover image
npm run render:cover

# Render the final 1080x1920 MP4
npm run render
```

---

## Reusable Workflow (Adapting for Another Brand)

This project is structured so you can adapt it to any brand without rewriting the animation engine. See [SKILL.md](./SKILL.md) and [REUSABLE_CREATIVE_WORKFLOW.md](./REUSABLE_CREATIVE_WORKFLOW.md) for the full playbook:

1. Copy `templates/campaign-input.template.json` to plan the new brand's palette, audience, storyboard copy, and CTA.
2. Replace `public/assets/logo.png` with the new brand's official logo.
3. Update `src/config/brand.ts` and `src/config/campaign.ts`.
4. Adjust SFX timestamps in `scripts/generate-audio.mjs` if scene durations change, then run `npm run audio`.
5. Run `npm run typecheck`, preview in `npm run studio`, and render with `npm run render:cover && npm run render`.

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
├── SKILL.md
├── DESIGN_RATIONALE.md
├── REUSABLE_CREATIVE_WORKFLOW.md
├── PROMPTS_USED.md
├── remotion.config.ts
├── tsconfig.json
└── package.json
```

## Audio Attribution

All audio in `public/assets/audio-bed.wav` is **original and programmatically synthesized** via `scripts/generate-audio.mjs` (no copyrighted commercial music or third-party unlicensed audio assets). The advertisement is also designed to remain fully understandable with sound muted.
