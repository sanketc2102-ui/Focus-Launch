/**
 * Theme system — three visual identities, one dark mode overlay.
 *
 * Each theme defines a set of CSS custom-property values.
 * The dark mode context toggles a parallel set of overrides
 * (--dm- prefixed variables) instead of rewriting the entire
 * palette, so themes still feel like themselves in dark mode.
 */

export const THEMES = {
  /**
   * CREAM & BLACK
   * Warm paper feel. Ink-black type on cream ground.
   * Signature: a torn-paper texture via CSS background noise + ink-stamp numbering.
   * Risk taken: near-black (#1a1710) as the sole accent — no colour at all.
   */
  cream: {
    id: 'cream',
    label: 'Cream & Black',
    description: 'Warm paper · ink focus',
    vars: {
      '--bg':          '#F5F1E8',
      '--bg-elevated': '#FDFAF4',
      '--bg-sunken':   '#EDE8DC',
      '--surface':     '#FDFAF4',
      '--border':      '#C8C0AE',
      '--border-light':'#DDD8CC',
      '--text-primary':'#1A1710',
      '--text-secondary':'#5C5648',
      '--text-muted':  '#8C8070',
      '--accent':      '#1A1710',
      '--accent-soft': '#3D3828',
      '--accent-bg':   '#E8E3D8',
      '--done-bg':     '#E5EDDE',
      '--done-text':   '#2C5E2A',
      '--done-border': '#7AAD6E',
      '--progress':    '#3D3828',
      '--font-display':'DM Serif Display, Georgia, serif',
      '--font-body':   'DM Sans, system-ui, sans-serif',
      '--font-mono':   'DM Mono, monospace',
      '--radius-sm':   '4px',
      '--radius-md':   '8px',
      '--radius-lg':   '12px',
      '--radius-pill': '100px',
      '--shadow-sm':   '0 1px 3px rgba(26,23,16,0.08)',
      '--shadow-md':   '0 4px 16px rgba(26,23,16,0.10)',
    },
  },

  /**
   * BLUE & MINT
   * Professional calm. Deep navy anchors; mint signals progress.
   * Signature: a left-border "focus stripe" that pulses on the active card.
   * Risk taken: white cards on a cool-slate ground instead of typical blue-on-white.
   */
  blue: {
    id: 'blue',
    label: 'Blue & Mint',
    description: 'Calm slate · mint momentum',
    vars: {
      '--bg':          '#EEF2F7',
      '--bg-elevated': '#FFFFFF',
      '--bg-sunken':   '#E4EAF2',
      '--surface':     '#FFFFFF',
      '--border':      '#C2CFE0',
      '--border-light':'#D8E3EE',
      '--text-primary':'#0E1F3D',
      '--text-secondary':'#3A5272',
      '--text-muted':  '#7A92B0',
      '--accent':      '#1850AD',
      '--accent-soft': '#2965CC',
      '--accent-bg':   '#E0EBFF',
      '--done-bg':     '#D8F5EC',
      '--done-text':   '#0E5C42',
      '--done-border': '#3EC99A',
      '--progress':    '#3EC99A',
      '--font-display':'DM Sans, system-ui, sans-serif',
      '--font-body':   'DM Sans, system-ui, sans-serif',
      '--font-mono':   'DM Mono, monospace',
      '--radius-sm':   '6px',
      '--radius-md':   '10px',
      '--radius-lg':   '14px',
      '--radius-pill': '100px',
      '--shadow-sm':   '0 1px 4px rgba(14,31,61,0.07)',
      '--shadow-md':   '0 6px 20px rgba(14,31,61,0.09)',
    },
  },

  /**
   * GRADIENT + WHITE + DARK BLUE (Designer's Choice)
   * "Focused Aurora" — a living gradient background that breathes behind crisp white cards.
   * Signature: animated gradient on --bg using CSS @keyframes; cards are pure white glass.
   * Risk taken: the entire page background is animated, not static.
   */
  aurora: {
    id: 'aurora',
    label: 'Aurora',
    description: 'Gradient · glass · white',
    vars: {
      '--bg':          'linear-gradient(135deg, #0D1B4B 0%, #142F7A 30%, #0D5C7A 65%, #0A8F84 100%)',
      '--bg-elevated': 'rgba(255,255,255,0.97)',
      '--bg-sunken':   'rgba(255,255,255,0.08)',
      '--surface':     'rgba(255,255,255,0.97)',
      '--border':      'rgba(255,255,255,0.18)',
      '--border-light':'rgba(255,255,255,0.10)',
      '--text-primary':'#0D1B4B',
      '--text-secondary':'#2A4080',
      '--text-muted':  '#6678A8',
      '--accent':      '#1238C8',
      '--accent-soft': '#2950E8',
      '--accent-bg':   '#E4EAFF',
      '--done-bg':     '#D0F5EC',
      '--done-text':   '#0B5C44',
      '--done-border': '#32C9A4',
      '--progress':    '#32C9A4',
      '--font-display':'DM Serif Display, Georgia, serif',
      '--font-body':   'DM Sans, system-ui, sans-serif',
      '--font-mono':   'DM Mono, monospace',
      '--radius-sm':   '8px',
      '--radius-md':   '12px',
      '--radius-lg':   '18px',
      '--radius-pill': '100px',
      '--shadow-sm':   '0 2px 8px rgba(13,27,75,0.12)',
      '--shadow-md':   '0 8px 32px rgba(13,27,75,0.18)',
    },
  },
};

/**
 * Dark mode overrides — applied on top of whichever theme is active.
 * Maps the same property names to the dark palette.
 */
export const DARK_OVERRIDES = {
  '--bg':           '#37353E',
  '--bg-elevated':  '#44444E',
  '--bg-sunken':    '#2E2C34',
  '--surface':      '#44444E',
  '--border':       '#5A5866',
  '--border-light': '#4D4B58',
  '--text-primary': '#D3DAD9',
  '--text-secondary':'#A8B2B1',
  '--text-muted':   '#715A5A',
  '--accent':       '#A89CC8',
  '--accent-soft':  '#C4B8E0',
  '--accent-bg':    '#3D3848',
  '--done-bg':      '#243828',
  '--done-text':    '#7EC898',
  '--done-border':  '#4A9E68',
  '--progress':     '#4A9E68',
  '--shadow-sm':    '0 1px 4px rgba(0,0,0,0.25)',
  '--shadow-md':    '0 6px 24px rgba(0,0,0,0.35)',
};

export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'cream';
