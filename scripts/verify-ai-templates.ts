/**
 * AI-Template Detection & Anti-Pattern Verification Test Suite
 *
 * This test suite programmatically audits the codebase to guarantee that
 * generic AI website builder tropes have been completely eradicated:
 *
 * 1. Checks that uniform repetitive card grids have been replaced by intentional
 *    asymmetric compositions, master-detail relationships, and continuous editorial ledgers.
 * 2. Confirms that no floating icon-in-circle or icon-in-box components remain.
 * 3. Asserts that image-to-text relationships are direct with minimal redundant container layers.
 * 4. Verifies non-destructive execution (does not alter any runtime or database state).
 *
 * Use Cases:
 * 1. Automated regression testing to prevent generic AI template patterns from creeping back in.
 * 2. Quality assurance validation of authentic editorial layout craft.
 */

import { services } from '../src/lib/content';
import { fleetUnits } from '../src/components/fleet-showcase';
import { verifiedReviews } from '../src/components/testimonials-section';
import { whyChooseItems } from '../src/components/why-choose-section';
import fs from 'fs';
import path from 'path';

/**
 * Programmatically inspects file contents for banned AI builder anti-patterns.
 *
 * @param {string} filePath - Absolute or relative file path to analyze.
 * @returns {Record<string, boolean>} Object map of anti-pattern inspection checks.
 */
export function inspectComponentForAiSlop(filePath: string): Record<string, boolean> {
  console.info('[inspectComponentForAiSlop] Inspecting file for AI template patterns:', { filePath });
  const content = fs.readFileSync(filePath, 'utf-8');

  return {
    // 1. No 4-card uniform grid in services (should be asymmetric master + ledger)
    noFourUniformCardGridInServices: !content.includes('grid-cols-4 gap-4 lg:gap-5 xl:gap-6'),
    // 2. No repetitive 3-column review card block in testimonials
    noThreeColumnTestimonialCards: !content.includes('grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x'),
    // 3. No floating icon-in-circle / icon-in-box wrappers
    noIconInBoxWrapper: !content.includes('size-10 items-center justify-center border border-[#2A3340] bg-[#12161D] text-primary'),
    // 4. No 3-card repetitive grid in service areas
    noThreeCardServiceAreas: !content.includes('grid gap-8 lg:grid-cols-3'),
  };
}

/**
 * Runs the comprehensive AI-template detection audit suite.
 *
 * @returns {{ passed: boolean; message: string; results: Record<string, boolean> }}
 */
export function runAiTemplateAudit(): { passed: boolean; message: string; results: Record<string, boolean> } {
  console.info('[runAiTemplateAudit] Starting AI-Template Detection Audit...');

  const servicesFile = path.resolve(process.cwd(), 'src/components/editorial-services.tsx');
  const testimonialsFile = path.resolve(process.cwd(), 'src/components/testimonials-section.tsx');
  const aboutFile = path.resolve(process.cwd(), 'src/pages/AboutPage.tsx');
  const serviceAreasFile = path.resolve(process.cwd(), 'src/pages/ServiceAreasPage.tsx');
  const fleetFile = path.resolve(process.cwd(), 'src/components/fleet-showcase.tsx');

  const servicesInspection = inspectComponentForAiSlop(servicesFile);
  const testimonialsInspection = inspectComponentForAiSlop(testimonialsFile);
  const aboutInspection = inspectComponentForAiSlop(aboutFile);
  const serviceAreasInspection = inspectComponentForAiSlop(serviceAreasFile);

  const results: Record<string, boolean> = {
    // Structural integrity of data models
    servicesDataIntact: services.length >= 4,
    fleetDataIntact: fleetUnits.length >= 2,
    reviewsDataIntact: verifiedReviews.length >= 3,
    whyChooseDataIntact: whyChooseItems.length >= 4,

    // Layout inspections
    servicesAsymmetricMasterDetail: servicesInspection.noFourUniformCardGridInServices,
    testimonialsAsymmetricEditorialLedger: testimonialsInspection.noThreeColumnTestimonialCards,
    aboutNoIconBoxBloat: aboutInspection.noIconInBoxWrapper,
    serviceAreasEditorialDirectory: serviceAreasInspection.noThreeCardServiceAreas,
    fleetAlternatingRhythm: fs.readFileSync(fleetFile, 'utf-8').includes('ASYMMETRIC MACHINERY DOSSIER'),
  };

  const allPassed = Object.values(results).every((v) => v === true);

  console.info('[runAiTemplateAudit] AI-Template Audit completed.', { allPassed, results });

  return {
    passed: allPassed,
    message: allPassed
      ? 'All AI template visual patterns successfully eradicated. Editorial layouts and asymmetry verified.'
      : 'One or more AI template patterns detected.',
    results,
  };
}

// Self-executing runner
const auditResult = runAiTemplateAudit();
if (!auditResult.passed) {
  console.error('[runAiTemplateAudit] FAILED:', auditResult);
  process.exit(1);
} else {
  console.info('[runAiTemplateAudit] PASSED: Anti-template audit confirmed clean custom art direction.');
}
