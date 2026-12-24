import { Sun } from 'lucide-react';
import { ToggleSwitch } from '../components/ToggleSwitch';

export default function HomePage({ devices, onShowDevices, onToggleDevice, unit = 'c' }) {
  const temperature = unit === 'f' ? '72.5°' : '22.5°';
  return (
    <>
      <section className="hero"><div className="hero-top"><span>MY HOME</span><span className="online">● ONLINE</span></div><h2>Everything feels just right.</h2><p>All devices connected · Updated now</p></section>
      <section className="metrics"><article><small>TEMPERATURE</small><strong>{temperature} <Sun className="sun" /></strong></article><article><small>HUMIDITY</small><strong>48% <span className="humid">≈</span></strong></article></section>
      <div className="section-title"><h2>Quick controls</h2><button className="link" onClick={onShowDevices} type="button">See all</button></div>
      <section className="quick-grid">{devices.slice(0, 4).map((device, index) => { const Icon = device.icon; return <article className="quick card" key={device.name}><div className="quick-head"><span className={`icon ${device.tone}`}><Icon size={19} /></span><ToggleSwitch checked={device.on} label={device.name} onChange={() => onToggleDevice(index)} /></div><b>{device.name}</b><small>{device.room}</small></article>; })}</section>
      <div className="section-title activity-title"><h2>Home activity</h2><small>Today</small></div><section className="activity card"><p><i /><b>08:42</b><strong>Living room light turned on</strong></p><p><i /><b>07:30</b><strong>Good morning routine completed</strong></p></section>
    </>
  );
}
