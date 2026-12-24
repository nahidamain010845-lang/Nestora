import { Sun } from 'lucide-react';
import { ToggleSwitch } from '../components/ToggleSwitch';

export default function HomePage({ devices, onToggleDevice, onShowDevices }) {
  return (
    <>
      <section className="hero">
        <div className="hero-top"><span>MY HOME</span><span className="online">● ONLINE</span></div>
        <h2>Everything feels just right.</h2>
        <p>All devices connected • Updated now</p>
      </section>
      <div className="metrics">
        <article><small>TEMPERATURE</small><strong>22.5° <Sun className="sun" /></strong></article>
        <article><small>HUMIDITY</small><strong>48% <span className="humid">≈</span></strong></article>
      </div>
      <div className="section-title"><h2>Quick controls</h2><button className="link" onClick={onShowDevices} type="button">See all</button></div>
      <div className="quick-grid">
        {devices.slice(0, 4).map((device, index) => {
          const Icon = device.icon;
          const name = device.name === 'Living room lights' ? 'Living room light' : device.name === 'Smart television' ? 'Smart TV' : device.name;
          return (
            <article className="quick card" key={device.name}>
              <div className="quick-head"><span className={`icon ${device.tone}`}><Icon size={21} /></span><ToggleSwitch checked={device.on} onChange={() => onToggleDevice(index)} label={`Toggle ${device.name}`} /></div>
              <b>{name}</b><small>{device.room.split(' ·')[0]}</small>
            </article>
          );
        })}
      </div>
      <div className="section-title activity-title"><h2>Home activity</h2><small>Today</small></div>
      <article className="activity card"><p><i />08:42 <b>Living room light turned on</b></p><p><i />07:30 <b>Good morning routine completed</b></p></article>
    </>
  );
}
