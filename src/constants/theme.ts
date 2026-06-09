export const COLORS = {
  primary: '#E8590C',     // Saffron Orange - CTAs, active states
  secondary: '#F5A623',   // Turmeric Gold - Tags, badges, secondary buttons
  dark: '#1A1A1A',        // Ink Black - Headings, primary text
  background: '#FFF8F0',  // Warm Cream - Background, cards
  cardBg: '#FFFFFF',
  muted: '#777777',       // Soft Gray - Body copy, placeholders
  success: '#2D6A4F',     // Leaf Green - Order confirmed, delivered
  error: '#C0392B',       // Chili Red - Cancel actions, error states
  border: '#E8E2D9',
  white: '#FFFFFF',
  lightGray: '#F0F0F0',
  confirmedBg: '#EBF3FF',
  confirmedText: '#0A58CA',
  preparingBg: '#FFF6DC',
  preparingText: '#B07B00',
  packedBg: '#F3EEFF',
  packedText: '#6F42C1',
  dispatchBg: '#FFF0E4',
  dispatchText: '#E8590C',
  deliveredBg: '#E8F5EE',
  deliveredText: '#2D6A4F',
  cancelledBg: '#FFECEC',
  cancelledText: '#C0392B',
  pendingBg: '#F0F0F0',
  pendingText: '#777777',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const TYPOGRAPHY = {
  h1: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    color: COLORS.dark,
    lineHeight: 34,
  },
  h2: {
    fontSize: 22,
    fontWeight: 'bold' as const,
    color: COLORS.dark,
    lineHeight: 28,
  },
  h3: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: COLORS.dark,
    lineHeight: 24,
  },
  body: {
    fontSize: 15,
    fontWeight: 'normal' as const,
    color: COLORS.dark,
    lineHeight: 22,
  },
  bodyMuted: {
    fontSize: 15,
    color: COLORS.muted,
    lineHeight: 22,
  },
  caption: {
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 16,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: COLORS.white,
  },
};
