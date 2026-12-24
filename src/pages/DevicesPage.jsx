import { Search } from 'lucide-react';
import { ToggleSwitch } from '../components/ToggleSwitch';

export default function DevicesPage({ devices, search, onSearch, onToggleDevice, unit = 'c' }) {
  const displayRoom = room => unit === 'f' ? room.replace('22°C', '72°F') : room;
  const filteredDevices = devices.map((device, index) => ({ ...device, index, room: displayRoom(device.room) })).filter(({ name, room }) => `${name} ${room}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <>
      <label className="search"><Search size={16} /><input onChange={event => onSearch(event.target.value)} placeholder="Search devices" value={search} /></label>
      <div className="section-title devices-title"><h2>All devices</h2><span className="pill">{devices.filter(device => device.on).length} ONLINE</span></div>
      <div className="device-list">
        {filteredDevices.map(({ index, ...device }) => {
          const Icon = device.icon;
          return (
            <article className="device card" key={device.name}>
              <span className={`icon ${device.tone}`}><Icon size={24} /></span>
              <div className="device-info"><b>{device.name}</b><small>{device.room}</small><span className={`state ${device.on ? 'active' : ''}`}>{device.on ? 'ON' : 'OFF'}</span></div>
              <ToggleSwitch checked={device.on} onChange={() => onToggleDevice(index)} label={`Toggle ${device.name}`} />
            </article>
          );
        })}
      </div>
      <p className="footnote">Device status updates when connected to your hub.</p>
    </>
  );
}
