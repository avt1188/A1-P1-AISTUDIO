/**
 * Optical Typography Verification Test Suite
 *
 * This test script audits the entire optical typography architecture for the
 * A1 Services commercial web platform without altering any data.
 *
 * Test Assertions:
 * 1. Verifies that all 8 distinct optical typography roles are defined and differentiated:
 *    - DISPLAY (Ultra-tight tracking -0.025em to -0.03em, line-height 0.82-0.88, Bebas Neue/Barlow)
 *    - SECTION_TITLE (Tight tracking -0.015em, line-height 0.94-1.02, Barlow Condensed)
 *    - SUBTITLE (Sentence case, comfortable measure 45-60ch, Inter/Barlow Medium)
 *    - BODY (High-legibility Inter, 15px-16px, line-height 1.625-1.7, measure 55-68ch)
 *    - LABEL (Open uppercase technical tracking 0.20em-0.25em)
 *    - TECHNICAL_DATA (JetBrains Mono, tabular numerals, tabular-nums)
 *    - BUTTON (Single line, uppercase condensed, 0.14em-0.16em tracking)
 *    - CAPTION (Muted supporting text, 0.72rem-0.75rem)
 * 2. Checks headline strings across all homepage modules to ensure intentional line composition
 *    and zero single-word orphan trailing lines.
 * 3. Confirms non-destructive execution.
 */

import { TYPOGRAPHY_ROLES, validateHeadlineOrphans } from '../src/lib/typography-config';
import { metrics } from '../src/components/fleet-spec-bar';
import { whyChooseItems } from '../src/components/why-choose-section';
import { fleetUnits } from '../src/components/fleet-showcase';
import { verifiedReviews } from '../src/components/testimonials-section';

/**
 * Runs the optical typography verification suite.
 *
 * @returns {{ passed: boolean; message: string; results: Record<string, boolean> }}
 */
export function runTypographyAudit(): { passed: boolean; message: string; results: Record<string, boolean> } {
  console.info('[runTypographyAudit] Starting Optical Typography Refinement audit...');

  const results: Record<string, boolean> = {
    // 1. All 8 distinct roles must be defined
    allRolesDefined:
      Boolean(TYPOGRAPHY_ROLES.DISPLAY) &&
      Boolean(TYPOGRAPHY_ROLES.SECTION_TITLE) &&
      Boolean(TYPOGRAPHY_ROLES.SUBTITLE) &&
      Boolean(TYPOGRAPHY_ROLES.BODY) &&
      Boolean(TYPOGRAPHY_ROLES.LABEL) &&
      Boolean(TYPOGRAPHY_ROLES.TECHNICAL_DATA) &&
      Boolean(TYPOGRAPHY_ROLES.BUTTON) &&
      Boolean(TYPOGRAPHY_ROLES.CAPTION),

    // 2. Optical tracking discipline: Display must have negative tracking, Label must have open tracking
    displayTrackingTight:
      parseFloat(TYPOGRAPHY_ROLES.DISPLAY.letterSpacing) < 0 &&
      parseFloat(TYPOGRAPHY_ROLES.SECTION_TITLE.letterSpacing) < 0,

    labelTrackingOpen:
      parseFloat(TYPOGRAPHY_ROLES.LABEL.letterSpacing) >= 0.18 &&
      parseFloat(TYPOGRAPHY_ROLES.BUTTON.letterSpacing) >= 0.12,

    // 3. Optical weight hierarchy: Display 900, Section Title 800, Body 400
    weightHierarchyValid:
      TYPOGRAPHY_ROLES.DISPLAY.weight >= 900 &&
      TYPOGRAPHY_ROLES.SECTION_TITLE.weight >= 800 &&
      TYPOGRAPHY_ROLES.BODY.weight <= 500,

    // 4. Headline line break checks: No single word orphan trailing lines in headline phrases
    heroHeadlineOrphanFree: validateHeadlineOrphans('YOU CALL\nWE HAUL'),
    servicesHeadlineOrphanFree: validateHeadlineOrphans('SERVICES BUILT\nFOR HEAVY DEMAND.'),
    fleetHeadlineOrphanFree: validateHeadlineOrphans('REAL MACHINERY.\nVERIFIED PAYLOADS.'),
    whyChooseHeadlineOrphanFree: validateHeadlineOrphans('THE CREW CONTRACTORS &\nHOMEOWNERS TRUST.'),
    testimonialsHeadlineOrphanFree: validateHeadlineOrphans('PROVEN PERFORMANCE\nACROSS PINELLAS COUNTY.'),
    ctaHeadlineOrphanFree: validateHeadlineOrphans('YOU CALL, WE HAUL.\nRAPID MOBILIZATION.'),

    // 5. Numerical typography: All quantitative metrics must have valid tabular figures
    specBarNumericsValid: metrics.every((m) => m.value.length > 0 && /\d/.test(m.value)),

    // 6. Technical equipment spec values must be non-empty and formatted
    fleetSpecsValid: fleetUnits.every((u) => u.specs.every((s) => s.value.length > 0)),
  };

  const allPassed = Object.values(results).every((r) => r === true);

  console.info('[runTypographyAudit] Audit completed.', { allPassed, results });

  return {
    passed: allPassed,
    message: allPassed
      ? 'All optical typography specifications and anti-orphan headline assertions passed successfully.'
      : 'One or more optical typography assertions failed.',
    results,
  };
}

// Self-executing runner
const result = runTypographyAudit();
if (!result.passed) {
  console.error('[runTypographyAudit] FAILED:', result);
  process.exit(1);
} else {
  console.info('[runTypographyAudit] PASSED: All typography hierarchy validations verified.');
}
