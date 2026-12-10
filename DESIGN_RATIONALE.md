# Design Rationale — God of Content Instagram Reel

## 1. Scroll-Stopping Hook (0–3s)
Small and medium business owners scrolling Instagram Reels decide within the first second whether an ad is relevant to their day-to-day reality. Instead of a slow logo intro or abstract motion graphics, **Scene 01** opens immediately on the core tension:
- **"Run your business."** (`#17141F`)
- **"Not a content department."** (`#D32138`)

Using staggered masked typography reveals (`MaskedText` with `cubic-bezier(0.16, 1, 0.3, 1)`), the headline establishes itself within the first ~1.0 second, while the official God of Content logo and `BUILT FOR BUSINESS OWNERS` badge anchor brand trust in the upper safe zone.

## 2. Audience Pain Point (3–6s)
Business owners who manage their own social media don't struggle with software complexity—they struggle with **mental overhead and inconsistency**. **Scene 02** ("THE DAILY CHAOS") surfaces three immediately recognizable thoughts:
- *"What do I post?"*
- *"Need a caption!"*
- *"Missed another post."*

Each card enters sequentially from a distinct direction (left, right, bottom) with natural spring physics (`SPRING_CONFIG.card`), subtle rotation (`-2.2°`, `+1.8°`, `-1.4°`), and soft multi-layered shadows—creating controlled visual tension while keeping 40px Inter SemiBold copy effortless to read on a 360px mobile screen.

## 3. Visual Transformation (6–10s)
Rather than explaining features with dense paragraphs, **Scene 03** ("From chaos to clarity.") visually resolves the disorder:
- The three scattered chaos cards compress inward as a brand-gradient (`#F97A16` → `#D32138`) directional orb sweeps across.
- A clean **Content Calendar** card (explicitly labeled as a *Conceptual workflow illustration* to avoid misrepresenting it as a live product screenshot) scales into place with a brand-gradient top accent bar.
- Sequential rows (`MON — Brand awareness — Post`, `WED — Product spotlight — Carousel`, `FRI — Engage audience — Post`) reveal with pastel category pills (`#FCE8EA`, `#FEF0DB`, `#E6F6EC`), demonstrating structure and predictability at a glance.

## 4. Brand Consistency
Every visual token is carried directly from `04 — Instagram Feed Ad — Master Final.png`:
- **Palette:** Warm `#F8F5F2` canvas, `#F3E9E5` comparison surface, `#17141F` primary dark, `#D32138` primary red, `#F97A16` accent orange, `#443E4A` supporting text, `#FFFFFF` cards.
- **Typography:** Inter (400–800 weights) loaded via `@remotion/google-fonts/Inter`.
- **Logo:** The official supplied `logo.png` is preserved without alteration or replacement.
- **Safe Zones:** Conservative padding (`top: 220px`, `bottom: 360px`, `left: 84px`, `right: 112px`) ensures zero essential text, branding, or CTA elements sit under Instagram Reels status bars, captions, or right-hand engagement icons.

## 5. Conversion-Focused CTA (10–15s)
**Scene 04** pairs three crisp benefit statements (*Plan your content.*, *Create on-brand posts.*, *Stay consistent.*) with the closing payoff (*Less content chaos. More business focus.*) and a high-contrast `#17141F` pill button: **`Start for free →`** (verified against `godofcontent.com`, which offers a free tier with 200 credits, 1 brand, and 1 platform). The CTA reaches full opacity at frame 374 and remains visible for **2.53 seconds** (frames 374–450, 76 frames @ 30 FPS), staying fully settled for **2.33 seconds** (frames 380–450, 70 frames @ 30 FPS).
