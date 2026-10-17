import SectionShell from '../components/SectionShell.jsx';
import TestimonialCarousel from '../components/TestimonialCarousel.jsx';
import { credibilityMarkers, formatCurrency, interestSavings } from '../data/fundData.js';

export default function ImpactCredibility() {
  return (
    <SectionShell
      id="impact"
      className="bg-white"
    >
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <TestimonialCarousel />
        <div className="cred-panel" data-reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {credibilityMarkers.map((marker) => (
              <span className="cred-pill" key={marker}>{marker}</span>
            ))}
          </div>
          <div className="mt-8 grid gap-3">
            <div className="impact-metric text-center">
              <strong>{interestSavings.percentagePoints}</strong>
              <span>percentage points lower interest</span>
            </div>
            <div className="impact-metric text-center">
              <strong>≈{formatCurrency(interestSavings.estimatedSavings)}</strong>
              <span>Estimated interest savings</span>
            </div>
          </div>
          <p className="mt-6 text-sm leading-6 text-ink/70">
            Illustrative estimate using {formatCurrency(interestSavings.principal)} in principal over {interestSavings.termYears} year
            at {interestSavings.microanRate}% simple interest versus an assumed {interestSavings.alternativeRate}% alternative rate.
            This is a modeled comparison, not verified borrower savings or a market-average claim.
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
