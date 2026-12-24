import { Sun } from 'lucide-react';
export default function SensorsPage({ unit = 'c' }) {
  const temperature = unit === 'f' ? '72.5°F' : '22.5°C';
  return <>
    <div className="connected card"><span/><b>All sensors connected</b><strong>LIVE</strong></div>
    <section className="metrics sensor-metrics"><article><small>TEMPERATURE</small><strong>{temperature} <Sun className="sun" /></strong><em>Comfortable</em></article><article><small>HUMIDITY</small><strong>48% <span className="humid">≈</span></strong><em>Normal range</em></article></section>
    <section className="chart card"><h2>Temperature history</h2><small>Last 12 hours</small><svg viewBox="0 0 360 100" role="img" aria-label="Temperature has gradually increased today"><path className="gridline" d="M0 25H360M0 55H360M0 85H360"/><polyline points="5,78 35,69 65,77 95,42 125,50 155,34 185,48 215,26 245,36 275,20 305,31 335,14"/>{[5,35,65,95,125,155,185,215,245,275,305,335].map((x,i)=><circle key={x} cx={x} cy={[78,69,77,42,50,34,48,26,36,20,31,14][i]} r="3"/>)}</svg><div className="chart-labels"><span>8 AM</span><span>2 PM</span><span>8 PM</span></div></section>
    <h2 className="subhead">Other sensors</h2><article className="sensor-row card"><span className="icon mint">✧</span><div><b>Air quality</b><small>AQI 32 · Healthy</small></div><strong>Good</strong></article><article className="sensor-row card"><span className="icon lilac">◉</span><div><b>Motion sensor</b><small>Hallway · Clear</small></div><strong>No motion</strong></article><div className="notice">Sensor readings refresh automatically.</div>
  </>;
}
