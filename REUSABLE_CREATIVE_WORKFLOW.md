# Reusable Creative Workflow — Remotion Performance Ad Pipeline

This document outlines the repeatable, configuration-driven workflow used to produce conversion-focused 9:16 Instagram Reels in Remotion. See also [skills/creative-campaign/SKILL.md](./skills/creative-campaign/SKILL.md) and [templates/campaign-input.template.json](./templates/campaign-input.template.json).

---

## 1. Required Campaign Inputs

Before writing code, gather:
1. **Product / Brand URL** (to verify live offers, free-tier availability, and tone of voice).
2. **Campaign Objective** (e.g., free signups, qualified website visits, product awareness).
3. **Core Pain Point & Value Proposition** (1-sentence problem + 1-sentence resolution).
4. **Target Audience** (specific role, company size, and daily friction).
5. **CTA Copy & Offer Verification** (e.g., `"Start for free →"` if a genuine free tier exists; otherwise `"Explore <Brand> →"`).

## 2. Brand Asset Requirements

- **Official Logo:** High-resolution PNG/SVG on a clean background (never AI-generated or recreated).
- **Master Static Reference:** Existing feed ad, landing page hero, or Figma export showing hierarchy, spacing, and card styling.
- **Color Tokens:** Primary dark, primary brand accent, secondary gradient accent, warm/light canvas, surface/comparison background, supporting text, and category tag colors.
- **Typography:** Exact font family and weights (e.g., Inter 400/500/600/700/800 via `@remotion/google-fonts`).

## 3. Target Audience Definition

Define the audience in `src/config/campaign.ts` and `audienceBadge`:
- Who is scrolling? (e.g., *SMB owners, startup founders, solo operators*)
- What stops their thumb in `< 1.0s`? (A direct contrast between what they *want* to do and what *drains* their time.)

## 4. Storyboard Generation Process

Structure 15-second (450 frames @ 30 FPS) vertical ads into four beat-driven scenes:
1. **Scene 01 — Hook (0–3s / 90 frames):** Bold editorial contrast headline + brand anchor within the first second.
2. **Scene 02 — Pain / Chaos (3–6s / 90 frames):** 3–4 short, scannable cards illustrating daily friction with controlled spring disorder.
3. **Scene 03 — Transformation (6–10s / 120 frames):** Visual morph from disorder into a structured, readable conceptual outcome (e.g., calendar, dashboard, checklist).
4. **Scene 04 — Benefit & CTA (10–15s / 150 frames):** 3 staggered benefits + closing contrast headline + high-contrast CTA visible for `>= 2.0s`.

## 5. Animation Implementation Process

1. **Centralize Tokens:** Put all colors, typography, and safe zones in `src/config/brand.ts` and all copy/timings in `src/config/campaign.ts`.
2. **Enforce Safe Zones:** Wrap every scene in `ReelShell.tsx` (`top >= 220px`, `bottom >= 360px`, `right >= 112px` for 1080×1920).
3. **Motion Discipline:**
   - Use custom cubic-bezier easing (`EASE.outExpo`, `EASE.inOutCubic`) and damped springs (`damping: 19–26`).
   - Use `MaskedText` (`overflow: hidden` + vertical slide) for crisp editorial typography.
   - Avoid excessive bounce, random particles, heavy glows, or abrupt hard cuts.
4. **Audio Sync:** Generate or supply a deterministic WAV/MP3 bed aligned to exact scene transition and card-reveal frame numbers (`scripts/generate-audio.mjs`).

## 6. Quality Assurance Checklist

Before final render:
- [ ] Run `npm run typecheck` (`tsc --noEmit`) with 0 errors.
- [ ] Render representative stills across all 4 scenes + mid-transition morph frames.
- [ ] Inspect stills at mobile scale (~360px width) for typography legibility and contrast.
- [ ] Verify no text, logo, or CTA falls outside Instagram Reels safe zones.
- [ ] Confirm official logo is undistorted and seamlessly blended onto the background.
- [ ] Verify zero overlapping or clipped text.
- [ ] Confirm CTA remains visible for at least 2 full seconds.
- [ ] Verify final MP4 properties: `1080 × 1920`, `30 FPS`, `15.0s`, `H.264`, `AAC`, `yuv420p`.

## 7. Rendering Instructions

```bash
# 1. Generate/update audio
npm run audio

# 2. Preview interactively in Remotion Studio
npm run studio

# 3. Render cover frame & final MP4
npm run render:cover
npm run render
```

## 8. Adapting This Workflow to Another Brand

1. Replace `public/assets/logo.png` with the new brand's official logo.
2. Update `BRAND.palette`, `BRAND.typography`, and `BRAND.assets` in `src/config/brand.ts`.
3. Update `CAMPAIGN` copy, `chaos.cards`, `transformation.rows`, and `cta.buttonText` in `src/config/campaign.ts`.
4. Adjust chord progression or SFX timings in `scripts/generate-audio.mjs` if scene durations change, then run `npm run audio`.
5. Preview, inspect stills, and run `npm run render`.
