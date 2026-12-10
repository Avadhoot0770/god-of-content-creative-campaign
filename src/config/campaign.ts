/**
 * Campaign-specific copy, timing, and storyboard configuration.
 * Keep all copy, timing, and calendar rows here so the template
 * can be reused across future campaigns and brands.
 */
export const REEL_SPEC = {
  id: 'GodOfContentReel',
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 450, // 15 seconds @ 30 FPS
} as const;

export const SCENE_TIMING = {
  hook: {
    start: 0,
    duration: 90, // 0–3s
  },
  chaos: {
    start: 90,
    duration: 90, // 3–6s
  },
  transformation: {
    start: 180,
    duration: 120, // 6–10s
  },
  cta: {
    start: 300,
    duration: 150, // 10–15s
  },
} as const;

export interface ChaosCardItem {
  id: string;
  text: string;
  rotationDeg: number;
  entryFrom: 'left' | 'right' | 'bottom';
  delayFrames: number;
}

export interface CalendarRowItem {
  day: string;
  topic: string;
  format: string;
  tagVariant: 'postRed' | 'carouselAmber' | 'postGreen';
  delayFrames: number;
}

export const CAMPAIGN = {
  audienceBadge: 'BUILT FOR BUSINESS OWNERS',
  hook: {
    line1: 'Run your business.',
    line2: 'Not a content',
    line3: 'department.',
  },
  chaos: {
    eyebrow: 'THE DAILY CHAOS',
    cards: [
      {
        id: 'what-to-post',
        text: 'What do I post?',
        rotationDeg: -2.2,
        entryFrom: 'left',
        delayFrames: 8,
      },
      {
        id: 'need-caption',
        text: 'Need a caption!',
        rotationDeg: 1.8,
        entryFrom: 'right',
        delayFrames: 22,
      },
      {
        id: 'missed-post',
        text: 'Missed another post.',
        rotationDeg: -1.4,
        entryFrom: 'bottom',
        delayFrames: 36,
      },
    ] as ChaosCardItem[],
  },
  transformation: {
    eyebrow: 'THE GOD OF CONTENT WAY',
    heading: 'From chaos to clarity.',
    calendarTitle: 'Content Calendar',
    conceptualNote: 'Conceptual workflow illustration',
    rows: [
      {
        day: 'MON',
        topic: 'Brand awareness',
        format: 'Post',
        tagVariant: 'postRed',
        delayFrames: 34,
      },
      {
        day: 'WED',
        topic: 'Product spotlight',
        format: 'Carousel',
        tagVariant: 'carouselAmber',
        delayFrames: 48,
      },
      {
        day: 'FRI',
        topic: 'Engage audience',
        format: 'Post',
        tagVariant: 'postGreen',
        delayFrames: 62,
      },
    ] as CalendarRowItem[],
  },
  cta: {
    benefits: [
      'Plan your content.',
      'Create on-brand posts.',
      'Stay consistent.',
    ],
    headlinePrimary: 'Less content chaos.',
    headlineAccent: 'More business focus.',
    /**
     * Verified on godofcontent.com: Free tier includes 200 credits,
     * 1 brand, and 1 platform ("Start for free").
     */
    buttonText: 'Start for free →',
    domainLabel: 'godofcontent.com',
  },
} as const;
