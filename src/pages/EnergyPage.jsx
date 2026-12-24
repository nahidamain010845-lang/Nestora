export default function EnergyPage({ period, onPeriodChange }) {
  return (
    <>
      <article className="total card"><small>TOTAL THIS MONTH</small><strong>284 kWh</strong><em>↓ 8.4% compared with last month</em></article>
      <div className="section-title daily-title"><h2>Daily consumption</h2><select onChange={event => onPeriodChange(event.target.value)} value={period}><option>This week</option><option>This month</option></select></div>
      <article className="bar-chart card"><div className="chart-area"><div className="y-labels"><span>30</span><span>20</span><span>10</span><span>0</span></div><div className="bars">{[22,27,19,31,25,34,23].map((value, index) => <div key={index}><i className={index === 5 ? 'highlight' : ''} style={{ height: `${value * 5.8}px` }} /><small>{'MTWTFSS'[index]}</small></div>)}</div></div></article>
      <h2 className="subhead">Estimated cost</h2>
      <div className="metrics costs"><article><small>THIS MONTH</small><strong>฿1,136</strong></article><article><small>DAILY AVERAGE</small><strong>฿42.80</strong></article></div>
      <h2 className="subhead top-users">Top energy users</h2>
      {[['Air conditioner',132,'blue'],['Water heater',64,'green'],['Lighting',48,'orange']].map(([name, value, color]) => <div className="usage" key={name}><div><b>{name}</b><small>{value} kWh</small></div><span><i className={color} style={{ width: `${value / 150 * 100}%` }} /></span></div>)}
    </>
  );
}
