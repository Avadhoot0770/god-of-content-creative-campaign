/**
 * Brand identity configuration for God of Content.
 * Derived directly from the official brand guidelines and
 * `04 — Instagram Feed Ad — Master Final.png`.
 */
export const BRAND = {
  name: 'God of Content',
  website: 'https://godofcontent.com/',
  palette: {
    primaryDark: '#17141F',
    primaryRed: '#D32138',
    accentOrange: '#F97A16',
    warmBg: '#F8F5F2',
    comparisonBg: '#F3E9E5',
    supportingText: '#443E4A',
    mutedText: '#6E6775',
    white: '#FFFFFF',
    badgeBg: '#FCE8EA',
    rowBg: '#F9F7F5',
    borderSubtle: 'rgba(23, 20, 31, 0.08)',
    tags: {
      postRed: {
        bg: '#FCE8EA',
        text: '#D32138',
      },
      carouselAmber: {
        bg: '#FEF0DB',
        text: '#C2610C',
      },
      postGreen: {
        bg: '#E6F6EC',
        text: '#15803D',
      },
    },
  },
  typography: {
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
    weights: {
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
      extraBold: 800,
    },
  },
  assets: {
    logoPath: 'assets/logo.png',
    audioBedPath: 'assets/audio-bed.wav',
  },
  /**
   * Conservative Instagram Reels safe zones (1080 × 1920).
   * Top 220px avoids camera/status bar & Reels header.
   * Bottom 360px avoids caption, audio ticker & engagement bar.
   * Right 140px avoids like/comment/share/more action stack.
   * Left 80px provides generous breathing room on 360px mobile previews.
   */
  safeZone: {
    top: 220,
    bottom: 360,
    left: 84,
    right: 112,
  },
} as const;
