# Prompts Used During Development

This document records the actual prompts and automated verification steps used to build and prepare this project. No prompts, research findings, or performance metrics have been fabricated.

---

## 1. Original Specification Prompt

````markdown
# God of Content — Premium Instagram Reel Advertisement

Act as a senior motion graphics designer, creative director, performance marketing specialist and expert Remotion developer.

Your task is to design, develop, animate and render a premium, conversion-focused Instagram Reel advertisement for God of Content.

Work autonomously inside the current project directory. Do not merely provide code snippets or instructions. Create the complete working project, install the required dependencies, implement the animations, preview the composition, resolve errors and render the final MP4.

## 1. Brand and design reference

Brand: God of Content

Website: https://godofcontent.com/

Existing Instagram Feed Ad:
https://www.figma.com/design/NqcfUuRO1sl3OMjzwoPgjL/?node-id=1012-2

Frame: 04 — Instagram Feed Ad — Master Final

Inspect any logo, screenshots and exported Figma assets available in the project directory. Use the existing advertisement as the primary visual reference.

Preserve its visual identity, typography, colour palette and core campaign concept.

Brand palette:

- Primary dark: #17141F
- Primary red: #D32138
- Accent orange: #F97A16
- Warm background: #F8F5F2
- Comparison background: #F3E9E5
- Supporting text: #443E4A
- White: #FFFFFF

Typography: Inter, using Regular, Medium, Semi Bold, Bold and Extra Bold weights.

Use the actual supplied brand logo. Do not generate a replacement logo.

## 2. Technical requirements

Use:

- React
- TypeScript
- Remotion
- CSS
- FFmpeg or Remotion's supported rendering pipeline

Video specifications:

- Resolution: 1080 × 1920 px
- Aspect ratio: 9:16
- Frame rate: 30 FPS
- Duration: 15 seconds
- Total frames: 450
- Output format: MP4
- Video codec: H.264
- Audio codec: AAC, if audio is included
- Colour space: standard SDR
- High-quality Instagram-ready rendering

Keep important text, branding and CTA elements within conservative Instagram Reels safe zones. Avoid placing essential information underneath platform interface overlays.

## 3. Campaign strategy

Target audience:

- Small and medium business owners
- Startup founders
- Entrepreneurs
- Business owners managing their own social media content

Campaign objective: Drive qualified website visits and encourage product exploration.

Core pain point: Business owners spend excessive time figuring out what to publish, writing captions and maintaining consistent social media content.

Core message: Run your business, not a content department.

Communicate the problem, product solution and benefit through visual storytelling rather than excessive explanatory text.

## 4. Storyboard and animation direction

### Scene 01 — Scroll-stopping hook

Duration: 0–3 seconds

Text:

Run your business.

Not a content department.

Visual direction:

- Warm off-white background.
- Official God of Content logo positioned within the upper safe zone.
- Bold, oversized editorial typography.
- Dark primary headline and red accent headline.
- Animate the text using staggered masked reveals.
- Use subtle upward motion and controlled easing.
- Establish the message within the first second.

Avoid slow introductions, generic logo animations or unnecessary opening effects.

### Scene 02 — The daily chaos

Duration: 3–6 seconds

Heading:

THE DAILY CHAOS

Animate three white floating cards:

- What do I post?
- Need a caption!
- Missed another post.

Visual direction:

- Cards enter sequentially from different directions.
- Apply subtle rotation and realistic soft shadows.
- Create a controlled sense of disorder.
- Use natural spring animations.
- Add subtle visual tension without making the composition messy or difficult to read.

The viewer should immediately recognise the frustration of managing business content.

### Scene 03 — The transformation

Duration: 6–10 seconds

Heading:

From chaos to clarity.

Animate the scattered task cards transforming into a clean, structured content calendar.

Use a subtle orange-to-red brand-gradient transition element.

Calendar heading:

Content Calendar

Calendar rows:

MON — Brand awareness — Post

WED — Product spotlight — Carousel

FRI — Engage audience — Post

Visual direction:

- Animate the calendar container into position.
- Reveal each calendar row sequentially.
- Use pastel category tags and subtle shadows.
- Maintain excellent mobile readability.
- Create a satisfying transformation from disorder to organisation.
- Use smooth position, scale and opacity interpolation.

The calendar is a conceptual product illustration, not a verified screenshot of the actual application. Do not misrepresent it as the real product interface.

### Scene 04 — Benefit and conversion

Duration: 10–15 seconds

Supporting message:

Plan your content.
Create on-brand posts.
Stay consistent.

Final headline:

Less content chaos.
More business focus.

Display the official God of Content logo.

CTA:

Explore God of Content →

If the official website confirms a genuinely free starting option, use “Start for free →” instead.

Visual direction:

- Create a premium, confident final composition.
- Use a dark or warm off-white background, whichever provides stronger brand consistency.
- Animate the benefit statements with a controlled stagger.
- Reveal the final CTA using a subtle scale and opacity transition.
- Keep the final CTA visible for at least two seconds.
- Finish with a clean, memorable brand impression.

## 5. Motion design quality

The reel must look like a professionally edited SaaS advertisement created by an established creative agency.

Implement:

- Smooth spring-based motion
- Custom easing curves
- Masked typography reveals
- Staggered text animations
- Seamless scene transitions
- Subtle scale and rotation
- Carefully controlled shadows
- Consistent visual rhythm
- Purposeful micro-interactions
- Strong visual hierarchy
- Frame-accurate animation timing

Avoid:

- Generic slideshow transitions
- Excessive bouncing
- Random particles
- Unnecessary 3D effects
- Heavy gradients
- Excessive glow
- Distracting backgrounds
- Overlapping text
- Template-like compositions
- Unreadably small typography
- Abrupt or unnatural transitions

Every animation must contribute to the advertisement's storytelling or visual hierarchy.

## 6. Audio and sound design

If suitable royalty-free or original audio is available, incorporate:

- Minimal modern instrumental background music
- Subtle whoosh transitions
- Soft card movement sounds
- A satisfying transformation sound
- A subtle CTA reveal sound

Synchronise sound effects with the visual animations.

Do not use copyrighted commercial music or unlicensed audio assets.

If licensed audio is unavailable, create a silent version or use original programmatically generated sound effects. Document the audio source.

The advertisement must remain understandable with sound muted.

## 7. Project architecture

Create a clean, reusable and modular project structure similar to:

- src/Root.tsx
- src/GodOfContentReel.tsx
- src/scenes/HookScene.tsx
- src/scenes/ChaosScene.tsx
- src/scenes/TransformationScene.tsx
- src/scenes/CTAScene.tsx
- src/components/
- src/config/brand.ts
- src/config/campaign.ts
- src/utils/animations.ts
- public/assets/
- output/
- README.md

You may improve this structure where technically appropriate.

Keep brand colours, typography, copy, timing, calendar content and CTA configurable so the workflow can be reused for future campaigns.

Use deterministic, frame-based animations compatible with Remotion rendering.

## 8. Reusable AI workflow

Create a separate REUSABLE_CREATIVE_WORKFLOW.md file containing:

- Required campaign inputs
- Brand asset requirements
- Target audience definition
- Storyboard generation process
- Animation implementation process
- Quality assurance checklist
- Rendering instructions
- Instructions for adapting the workflow to another brand

Also create PROMPTS_USED.md containing the actual prompts used during development. Do not invent prompts or claim manual work that was completed by AI.

## 9. Quality assurance

Before final rendering:

- Inspect all four scenes.
- Check representative frames throughout the timeline.
- Preview the composition at approximately 360 px mobile width.
- Verify text readability and contrast.
- Verify Instagram Reels safe zones.
- Check all transitions.
- Check for clipping and overlapping elements.
- Confirm the official logo is not distorted.
- Verify audio synchronisation if audio is included.
- Confirm the video duration, resolution and frame rate.
- Resolve all build and rendering errors.

Do not stop after the first working implementation. Inspect the actual rendered visuals and make meaningful refinements.

## 10. Final deliverables

Produce:

1. output/God-of-Content-Instagram-Reel-Final.mp4
2. output/God-of-Content-Reel-Cover.png
3. Complete editable Remotion source code
4. README.md
5. REUSABLE_CREATIVE_WORKFLOW.md
6. PROMPTS_USED.md
7. DESIGN_RATIONALE.md

The design rationale should briefly explain the hook, audience pain point, visual transformation, brand consistency and conversion-focused CTA.

Include instructions for launching Remotion Studio and rendering the video again.

## 11. Execution instructions

Start by inspecting the available project assets.

Set up the complete project using compatible dependencies. Implement the scenes and animations, launch the preview, inspect the output, fix issues and render the final video.

Use your independent creative judgement to improve the storyboard where necessary without introducing unsupported product claims.

Prioritise originality, advertising effectiveness, premium motion design, mobile readability and brand consistency.

Do not ask for intermediate approvals unless an essential asset, permission or dependency is genuinely unavailable.

Do not stop at planning. Execute the complete project now.
````

---

## 2. Automated Verification & Visual QA Steps

- **Visual Reference Inspection:** Inspected `reference-ad.png` (from `04 — Instagram Feed Ad — Master Final`) and `logo.png` in the workspace to preserve exact brand colors, typography hierarchy, card surfaces, and pill tag styling.
- **CTA Verification:** Searched `godofcontent.com` (`"godofcontent.com free trial or start for free pricing"`) to confirm the presence of a free starting tier (200 credits, 1 brand, 1 platform), validating `"Start for free →"`.
- **Iterative Visual QA Refinements:** Inspected rendered preview frames (`f050-hook.png`, `f150-chaos.png`, `f196-morph.png`, `f265-calendar.png`, `f410-cta.png`) and refined `BrandHeader.tsx` (`brightness(1.035) contrast(1.05)` with `mixBlendMode: 'multiply'` over `warmBg`, logo height `106px`) and `brand.ts` (`safeZone.right: 112`) before rendering the final MP4 and cover PNG.

---

## 3. Repository & Packaging Prompts

Following the initial build, two follow-up prompts directed GitHub publication preparation:
1. Packaging the project with `.gitignore`, a reusable `SKILL.md`, a configurable campaign template, corrected frame-to-second calculations, and removal of unsupported claims.
2. Organizing the reusable skill at `skills/creative-campaign/SKILL.md`, adding portable relative paths and visual previews to `README.md`, including the complete original specification prompt in `PROMPTS_USED.md`, configuring `origin` to `https://github.com/Avadhoot0770/god-of-content-creative-campaign.git`, and staging for approval before pushing.
