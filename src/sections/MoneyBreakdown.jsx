import SectionShell from '../components/SectionShell.jsx';
import { allocationData } from '../data/fundData.js';

const gradientStops = allocationData.reduce((stops, item, index) => {
  const start = allocationData.slice(0, index).reduce((sum, segment) => sum + segment.value, 0);
  const end = start + item.value;
  return `${stops} ${item.color} ${start}% ${end}%,`;
}, '').slice(0, -1);

export default function MoneyBreakdown() {
  return (
    <SectionShell
      id="allocation"
      eyebrow="Where the money goes"
      title="Most donated dollars are working directly as loans, with a deliberate reserve."
    >
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="donut-wrap" data-reveal>
          <div className="donut-chart" style={{ background: `conic-gradient(${gradientStops})` }}>
            <div className="donut-hole">
              <strong>47%</strong>
              <span>deployed</span>
            </div>
          </div>
        </div>

        <div className="space-y-4" data-reveal>
          {allocationData.map((item) => (
            <div className="allocation-row" key={item.label}>
              <span className="flex items-center gap-3">
                <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="font-medium text-teal">{item.label}</span>
              </span>
              <span className="font-semibold text-ink">{item.value}%</span>
            </div>
          ))}
          <p className="pt-3 text-sm leading-6 text-ink/65">
            Operating costs are intentionally narrow and reviewed alongside each public fund update.
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
