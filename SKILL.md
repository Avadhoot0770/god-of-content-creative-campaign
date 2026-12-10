---
name: vertical-reel-ad-generator
description: End-to-end workflow for designing, animating, verifying, and rendering a 15-second (450 frames @ 30 FPS) 9:16 Instagram Reel advertisement in React, TypeScript, and Remotion. Reusable for any brand by swapping brand assets, palette tokens, target audience, and campaign configuration.
---

# Vertical Reel Ad Generator (Remotion)

Use this skill to produce a conversion-focused, agency-grade 9:16 (`1080 × 1920 px`, `30 FPS`, `15 seconds / 450 frames`) Instagram Reel advertisement from brand assets and a campaign brief.

## 1. Required Inputs

Collect and verify the following inputs before writing code:

1. **Brand Assets:**
   - Official brand logo (`public/assets/logo.png`) — never generate or replace the official logo.
   - Static visual reference (e.g., existing feed ad or landing page hero) for typography, spacing, and card hierarchy.
2. **Brand Identity (`src/config/brand.ts`):**
   - Color palette (`primaryDark`, `primaryRed` / primary accent, `accentOrange` / secondary accent, `warmBg`, `comparisonBg`, `supportingText`, `white`, and pastel tag tokens).
   - Typography family and weights (e.g., `Inter` 400, 500, 600, 700, 800).
   - Conservative Instagram Reels safe zones (`top: 220`, `bottom: 360`, `left: 84`, `right: 112`).
3. **Target Audience & Campaign Config (`src/config/campaign.ts` or `templates/campaign-input.template.json`):**
   - Audience badge, persona definition, and core pain point.
   - Scene copy for all 4 scenes:
     - **Scene 01 (0–3s / frames 0–90):** Scroll-stopping contrast hook.
     - **Scene 02 (3–6s / frames 90–180):** 3 daily-chaos cards with directional spring entries.
     - **Scene 03 (6–10s / frames 180–300):** Transformation heading + conceptual structured artifact (explicitly labeled as conceptual, not an unverified product screenshot).
     - **Scene 04 (10–15s / frames 300–450):** 3 staggered benefit statements, closing headline, official logo, and verified CTA (`"Start for free →"` only if a free tier is verified on the official site; otherwise `"Explore <Brand> →"`).

## 2. Execution Instructions

1. **Verify Offer & Assets:**
   - Inspect the supplied logo and static reference visually.
   - Confirm whether the brand's official website offers a genuine free starting tier before using `"Start for free →"`.
2. **Configure Tokens:**
   - Update `src/config/brand.ts` with the brand's palette, font weights, and asset paths.
   - Update `src/config/campaign.ts` with the storyboard copy, timing, chaos cards, and calendar/workflow rows.
3. **Generate Synchronized Audio (Royalty-Free / Original):**
   - Run `npm run audio` (`scripts/generate-audio.mjs`) to synthesize a deterministic 15.0s (`44.1 kHz` stereo WAV) instrumental bed and frame-accurate SFX aligned to scene transitions and card/row reveals.
   - Never use copyrighted commercial music or unlicensed audio.
4. **Implement & Refine Scenes:**
   - Keep all scenes wrapped in `ReelShell.tsx` to enforce Instagram Reels safe zones.
   - Use deterministic, frame-based Remotion animations (`spring`, `interpolate`, custom `cubic-bezier` easing in `src/utils/animations.ts`).
   - Ensure the ad remains completely understandable with sound muted.
5. **Preview & Visual QA:**
   - Run `npm run typecheck` (`tsc --noEmit`).
   - Render representative stills across all 4 scenes (e.g., `npx remotion still ... --frame=50`, `150`, `196`, `265`, `410`) and inspect them at ~360px mobile width.
   - Refine any logo blending, contrast, spacing, or clipping issues before final rendering.
6. **Final Render:**
   - Run `npm run render:cover` to generate the cover PNG.
   - Run `npm run render` to output the `1080 × 1920`, `30 FPS`, `450-frame` `H.264` + `AAC` MP4 (`yuv420p`).

## 3. Constraints

- **No Unverified Claims:** Do not fabricate performance metrics, user counts, or product screenshots. Label conceptual UI illustrations clearly.
- **No Unlicensed Assets:** Use only the supplied brand assets, Google Fonts (`@remotion/google-fonts`), and original/programmatic or properly licensed audio.
- **No Unsupported Performance Guarantees:** Use `"conversion-focused"` rather than unsupported claims like `"high-converting"`.
- **Exact Frame-to-Second Math:** At `30 FPS`, `seconds = frames / 30` (e.g., `90 frames = 3.0s`, `120 frames = 4.0s`, `150 frames = 5.0s`, `450 frames = 15.0s`).
- **CTA Visibility:** Keep the final CTA fully visible for at least `60 frames` (`2.0 seconds`).

## 4. Quality Assurance Checklist

- [ ] `npm run typecheck` passes with zero errors.
- [ ] All 4 scenes inspected via rendered stills; legible at 360px mobile width.
- [ ] All text, logo, and CTA elements sit inside Instagram Reels safe zones.
- [ ] Official logo is undistorted and cleanly blended into the background.
- [ ] Zero overlapping text, clipping, or abrupt cuts.
- [ ] Final CTA visible for `>= 2.0s` (`>= 60 frames` @ `30 FPS`).
- [ ] Output MP4 matches `1080 × 1920`, `9:16`, `30 FPS`, `15.0s`, `H.264`, `AAC`, `yuv420p`.

## 5. Expected Outputs

- `output/<Brand>-Instagram-Reel-Final.mp4`
- `output/<Brand>-Reel-Cover.png`
- Editable Remotion source (`src/`)
- `README.md`, `DESIGN_RATIONALE.md`, `PROMPTS_USED.md`

## 6. Adapting to Another Brand

1. Replace `public/assets/logo.png` with the new brand's official logo.
2. Copy `templates/campaign-input.template.json` to plan the new brand's tokens and copy.
3. Update `src/config/brand.ts` and `src/config/campaign.ts`.
4. Adjust SFX timestamps in `scripts/generate-audio.mjs` if scene durations change, then run `npm run audio`.
5. Run `npm run typecheck`, inspect preview stills, and run `npm run render:cover && npm run render`.
