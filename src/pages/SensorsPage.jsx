import { Circle, Sun, Wind } from 'lucide-react';

export default function SensorsPage() {
  return (
    <>
      <article className="connected card"><span /><b>All sensors connected</b><strong>LIVE</strong></article>
      <div className="metrics sensor-metrics">
        <article><small>TEMPERATURE</small><strong>22.5°C <Sun className="sun" /></strong><em>Comfortable</em></article>
        <article><small>HUMIDITY</small><strong>48% <span className="humid">≈</span></strong><em>Normal range</em></article>
      </div>
      <article className="chart card">
        <h2>Temperature history</h2><small>Last 12 hours</small>
        <svg aria-label="Temperature over the last 12 hours" role="img" viewBox="0 0 320 115" preserveAspectRatio="none">
          <path className="gridline" d="M0 28H320M0 58H320M0 88H320" />
          <polyline points="5,80 34,72 62,79 91,47 120,55 149,38 177,54 206,29 235,40 264,23 292,35 317,16" />
          {[[5,80],[34,72],[62,79],[91,47],[120,55],[149,38],[177,54],[206,29],[235,40],[264,23],[292,35],[317,16]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.8" />)}
        </svg>
        <div className="chart-labels"><span>8 AM</span><span>2 PM</span><span>8 PM</span></div>
      </article>
      <h2 className="subhead">Other sensors</h2>
      <article className="sensor-row card"><span className="icon mint"><Wind /></span><div><b>Air quality</b><small>AQI 32 · Healthy</small></div><strong>Good</strong></article>
      <article className="sensor-row card"><span className="icon lilac"><Circle /></span><div><b>Motion sensor</b><small>Hallway · Clear</small></div><strong>No motion</strong></article>
      <aside className="notice">Sensor readings refresh automatically.</aside>
    </>
  );
}
