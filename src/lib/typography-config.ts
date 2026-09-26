/**
 * Commercial Optical Typography System Configuration
 *
 * Central configuration file for all typographic tokens, font metrics,
 * optical hierarchy categories, and responsive compositional rules.
 *
 * Distinct Optical Roles:
 * 1. DISPLAY: Massive, high-impact condensed headlines with tight negative tracking (-0.025em to -0.03em)
 *    and leading (0.82 to 0.88). Intentional line breaks prevent single-word orphans.
 * 2. SECTION TITLE: Authoritative condensed section headers with tight tracking (-0.015em),
 *    rhythmic two-line phrasing, and calibrated headline-to-subhead spacing.
 * 3. SUBTITLE: Measured subheadings in refined sans or condensed medium, constrained measure (45ch-60ch).
 * 4. BODY: High-legibility Inter body copy (15px-16px, 1.625 line height, 55ch-68ch measure)
 *    with optical contrast compensation for dark surfaces.
 * 5. LABEL: Crisp uppercase technical eyebrows and tags with open tracking (0.20em to 0.25em).
 * 6. TECHNICAL DATA: JetBrains Mono tabular figures (tabular-nums) with paired open-tracked units.
 * 7. BUTTON: Condensed uppercase button typography (0.14em tracking, single line, optical centering).
 * 8. CAPTION: Understated supporting metadata, timestamps, and fine-print disclaimers.
 *
 * Use Cases:
 * 1. Consistent typographic application across all marketing and operational views.
 * 2. Automated non-destructive auditing in test suites.
 */

export interface TypographyRoleSpec {
  role: string;
  fontFamily: string;
  weight: number;
  letterSpacing: string;
  lineHeight: string;
  textTransform: 'uppercase' | 'none' | 'capitalize';
  description: string;
}

export const TYPOGRAPHY_ROLES: Record<string, TypographyRoleSpec> = {
  DISPLAY: {
    role: 'DISPLAY',
    fontFamily: 'Bebas Neue, Barlow Condensed, Anton, sans-serif',
    weight: 900,
    letterSpacing: '-0.025em',
    lineHeight: '0.84',
    textTransform: 'uppercase',
    description: 'Heroic, full-bleed statements with ultra-tight tracking and intentional line composition.',
  },
  SECTION_TITLE: {
    role: 'SECTION_TITLE',
    fontFamily: 'Barlow Condensed, Bebas Neue, sans-serif',
    weight: 800,
    letterSpacing: '-0.015em',
    lineHeight: '0.96',
    textTransform: 'uppercase',
    description: 'Major section titles with tight condensed tracking and two-line balanced phrasing.',
  },
  SUBTITLE: {
    role: 'SUBTITLE',
    fontFamily: 'Inter, ui-sans-serif, sans-serif',
    weight: 500,
    letterSpacing: '-0.005em',
    lineHeight: '1.45',
    textTransform: 'none',
    description: 'Introductory subhead providing concrete context beneath section titles.',
  },
  BODY: {
    role: 'BODY',
    fontFamily: 'Inter, ui-sans-serif, sans-serif',
    weight: 400,
    letterSpacing: '0.005em',
    lineHeight: '1.65',
    textTransform: 'none',
    description: 'High-legibility reading prose constrained to 55-68 characters per line.',
  },
  LABEL: {
    role: 'LABEL',
    fontFamily: 'Barlow Condensed, JetBrains Mono, sans-serif',
    weight: 700,
    letterSpacing: '0.22em',
    lineHeight: '1.0',
    textTransform: 'uppercase',
    description: 'Uppercase technical eyebrows, category identifiers, and form field tags.',
  },
  TECHNICAL_DATA: {
    role: 'TECHNICAL_DATA',
    fontFamily: 'JetBrains Mono, ui-monospace, monospace',
    weight: 700,
    letterSpacing: '-0.01em',
    lineHeight: '1.1',
    textTransform: 'uppercase',
    description: 'Tabular numerals for payload, dimensions, tonnage, and operating timestamps.',
  },
  BUTTON: {
    role: 'BUTTON',
    fontFamily: 'Barlow Condensed, sans-serif',
    weight: 800,
    letterSpacing: '0.14em',
    lineHeight: '1.0',
    textTransform: 'uppercase',
    description: 'Single-line actionable CTA controls with engineered letter spacing and vertical centering.',
  },
  CAPTION: {
    role: 'CAPTION',
    fontFamily: 'Inter, JetBrains Mono, sans-serif',
    weight: 400,
    letterSpacing: '0.02em',
    lineHeight: '1.4',
    textTransform: 'none',
    description: 'Muted photo attribution, disclaimer notes, and quiet secondary metadata.',
  },
};

/**
 * Validates whether a headline string contains potentially orphaned single words.
 * An orphan occurs when the last line consists of a single short word (< 4 characters).
 *
 * @param {string} text - Headline text to evaluate.
 * @returns {boolean} True if no dangerous orphan pattern detected.
 */
export function validateHeadlineOrphans(text: string): boolean {
  console.info('[validateHeadlineOrphans] Checking headline for orphan words:', { text });
  if (!text || text.trim().length === 0) return true;

  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length > 1) {
    const lastLine = lines[lines.length - 1];
    const words = lastLine.split(/\s+/);
    if (words.length === 1 && words[0].length <= 4) {
      console.warn('[validateHeadlineOrphans] Potential orphan word on last line:', words[0]);
      return false;
    }
  }
  return true;
}
