import { Bell, ChevronRight, CircleHelp, LogIn, LogOut, Moon, Sun, Thermometer, UserRound } from 'lucide-react';

function SettingRow({ icon: Icon, title, detail, children }) {
  return <div className="setting-row"><span className="setting-icon"><Icon size={19}/></span><div className="setting-copy"><b>{title}</b><small>{detail}</small></div>{children}</div>;
}
function Choice({ value, options, onChange }) {
  return <div className="choice-group">{options.map(option => <button aria-pressed={value === option.value} className={value === option.value ? 'choice active' : 'choice'} key={option.value} onClick={() => onChange(option.value)} type="button">{option.label}</button>)}</div>;
}
export default function SettingsPage({ email, settings, onChange, onLogin, onSignOut }) {
  return <section className="settings-page">
    <article className="card account-card"><span className="account-avatar"><UserRound size={24}/></span><div><b>{email || 'Guest account'}</b><small>{email ? 'Signed in to Nestora' : 'Explore with demo home data'}</small></div></article>
    <h2 className="settings-heading">Preferences</h2>
    <article className="card settings-card">
      <SettingRow icon={Thermometer} title="Temperature" detail="Choose how readings are shown"><Choice value={settings.unit} options={[{value:'c',label:'°C'},{value:'f',label:'°F'}]} onChange={unit => onChange({...settings, unit})}/></SettingRow>
      <SettingRow icon={settings.theme === 'dark' ? Moon : Sun} title="Appearance" detail="Choose the app color theme"><Choice value={settings.theme} options={[{value:'light',label:'Light'},{value:'dark',label:'Dark'}]} onChange={theme => onChange({...settings, theme})}/></SettingRow>
      <SettingRow icon={Bell} title="Notifications" detail="Home and device updates"><button aria-checked={settings.notifications} className={`switch ${settings.notifications ? 'on' : ''}`} onClick={() => onChange({...settings, notifications: !settings.notifications})} role="switch" type="button"><i/></button></SettingRow>
    </article>
    <h2 className="settings-heading">Account</h2>
    <article className="card settings-card">
      {email ? <button className="action-row danger" onClick={onSignOut} type="button"><LogOut size={19}/><span>Sign out</span><ChevronRight size={17}/></button> : <button className="action-row" onClick={onLogin} type="button"><LogIn size={19}/><span>Sign in or create an account</span><ChevronRight size={17}/></button>}
    </article>
    <div className="settings-help"><CircleHelp size={17}/><span>Nestora demo · Settings are saved on this device</span></div>
  </section>;
}
