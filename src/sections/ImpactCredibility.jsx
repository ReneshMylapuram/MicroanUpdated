import SectionShell from '../components/SectionShell.jsx';
import { credibilityMarkers } from '../data/fundData.js';

export default function ImpactCredibility() {
  return (
    <SectionShell
      id="impact"
      eyebrow="Impact & credibility"
      title="Built to be understandable to donors, borrowers, and external reviewers."
      className="bg-white"
    >
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <figure className="quote-panel" data-reveal>
          <blockquote>
            "A small bridge loan helped us cover inventory before a delayed invoice cleared. The terms felt fair, and the process felt like neighbors solving a problem together."
          </blockquote>
          <figcaption>VARC AI Services</figcaption>
        </figure>
        <div className="cred-panel" data-reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal/60">Review-ready signals</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {credibilityMarkers.map((marker) => (
              <span className="cred-pill" key={marker}>{marker}</span>
            ))}
          </div>
          <div className="mt-8 grid gap-3">
            <div className="impact-metric">
              <strong>22%</strong>
              <span>average interest saved</span>
            </div>
            <div className="impact-metric">
              <strong>$1,100</strong>
              <span>saved for our business</span>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
