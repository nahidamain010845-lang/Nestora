import { useEffect, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { BottomNavigation } from './components/BottomNavigation';
import { initialDevices, initialScenes } from './data';
import { supabase } from './supabase';
import HomePage from './pages/HomePage';
import DevicesPage from './pages/DevicesPage';
import SensorsPage from './pages/SensorsPage';
import ScenesPage from './pages/ScenesPage';
import EnergyPage from './pages/EnergyPage';
import LoginPage from './pages/LoginPage';
import SettingsPage from './pages/SettingsPage';

const defaultSettings = { unit: 'c', theme: 'light', notifications: true };
function readSettings() {
  try { return { ...defaultSettings, ...JSON.parse(localStorage.getItem('nestora-settings') || '{}') }; }
  catch { return defaultSettings; }
}
function getDeviceType(name) {
  if (/air conditioner/i.test(name)) return 'air_conditioner';
  if (/fan/i.test(name)) return 'fan';
  if (/television|tv/i.test(name)) return 'television';
  if (/lamp|light/i.test(name)) return 'light';
  return 'device';
}
function deviceFromRow(row) {
  const sample = initialDevices.find(device => getDeviceType(device.name) === row.device_type) || initialDevices[0];
  const room = row.room || sample.room;
  return { id: row.id, name: row.name, room: row.device_type === 'air_conditioner' && !room.includes('°') ? `${room} · 22°C` : room, icon: sample.icon, tone: sample.tone, on: row.is_on };
}
function sceneFromRow(row) {
  const sample = initialScenes.find(scene => scene.name === row.name);
  const actions = Array.isArray(row.actions) ? row.actions : [];
  return { id: row.id, name: row.name, when: row.trigger_description || 'Tap to customize', description: actions.map(action => action.label).filter(Boolean).join(' · ') || 'No actions added yet', icon: sample?.icon || initialScenes[0].icon, enabled: row.enabled };
}

export default function App() {
  const [page, setPage] = useState('home');
  const [devices, setDevices] = useState(initialDevices);
  const [scenes, setScenes] = useState(initialScenes);
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState('This week');
  const [settings, setSettings] = useState(readSettings);
  const [email, setEmail] = useState('');
  const [userId, setUserId] = useState('');
  const [syncMessage, setSyncMessage] = useState('');

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user?.email || '');
      setUserId(data.session?.user?.id || '');
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email || '');
      setUserId(session?.user?.id || '');
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !userId) return;
    let cancelled = false;
    async function loadAccountData() {
      setSyncMessage('Loading your home…');
      const [deviceResult, sceneResult] = await Promise.all([
        supabase.from('devices').select('*').order('created_at'),
        supabase.from('scenes').select('*').order('created_at'),
      ]);
      if (cancelled) return;
      if (deviceResult.error || sceneResult.error) {
        setSyncMessage('Could not load saved home data. Please refresh and try again.');
        return;
      }
      let deviceRows = deviceResult.data || [];
      let sceneRows = sceneResult.data || [];
      if (!deviceRows.length) {
        const { data, error } = await supabase.from('devices').insert(initialDevices.map(device => ({
          user_id: userId, name: device.name, room: device.room.split(' · ')[0], device_type: getDeviceType(device.name), icon: 'home-device', is_on: device.on,
        }))).select('*');
        if (error) { setSyncMessage('Signed in, but sample devices could not be saved to your account.'); return; }
        deviceRows = data;
      }
      if (!sceneRows.length) {
        const { data, error } = await supabase.from('scenes').insert(initialScenes.map(scene => ({
          user_id: userId, name: scene.name, trigger_description: scene.when, actions: [{ label: scene.description }], enabled: scene.enabled,
        }))).select('*');
        if (error) { setSyncMessage('Signed in, but sample scenes could not be saved to your account.'); return; }
        sceneRows = data;
      }
      if (!cancelled) {
        setDevices(deviceRows.map(deviceFromRow));
        setScenes(sceneRows.map(sceneFromRow));
        setSyncMessage('Your devices and scenes are saved to your account.');
        window.setTimeout(() => setSyncMessage(current => current === 'Your devices and scenes are saved to your account.' ? '' : current), 4500);
      }
    }
    loadAccountData();
    return () => { cancelled = true; };
  }, [userId]);

  function updateSettings(next) {
    setSettings(next);
    try { localStorage.setItem('nestora-settings', JSON.stringify(next)); } catch { /* keep the current session setting */ }
  }
  function toggleDevice(index) {
    const device = devices[index];
    if (!device) return;
    const nextOn = !device.on;
    setDevices(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, on: nextOn } : item));
    if (supabase && userId && device.id) supabase.from('devices').update({ is_on: nextOn }).eq('id', device.id).then(({ error }) => {
      if (error) setSyncMessage('Could not save that device change. Please try again.');
    });
  }
  function toggleScene(index) {
    const scene = scenes[index];
    if (!scene) return;
    const enabled = !scene.enabled;
    setScenes(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, enabled } : item));
    if (supabase && userId && scene.id) supabase.from('scenes').update({ enabled }).eq('id', scene.id).then(({ error }) => {
      if (error) setSyncMessage('Could not save that routine change. Please try again.');
    });
  }
  async function addScene() {
    const draft = { name: 'New routine', when: 'Tap to customize', description: 'No actions added yet', icon: null, enabled: false };
    if (supabase && userId) {
      const { data, error } = await supabase.from('scenes').insert({ user_id: userId, name: draft.name, trigger_description: draft.when, actions: [], enabled: false }).select('*').single();
      if (error) { setSyncMessage('Could not save a new routine. Please try again.'); return; }
      setScenes(current => [sceneFromRow(data), ...current]);
    } else setScenes(current => [draft, ...current]);
  }
  async function signOut() {
    if (supabase) {
      const { error } = await supabase.auth.signOut();
      if (error) { setSyncMessage('Could not sign out right now. Please try again.'); return; }
    }
    setDevices(initialDevices);
    setScenes(initialScenes);
    setSyncMessage('');
    setPage('home');
  }
  function renderPage() {
    switch (page) {
      case 'devices': return <DevicesPage devices={devices} onSearch={setSearch} onToggleDevice={toggleDevice} search={search} unit={settings.unit} />;
      case 'sensors': return <SensorsPage unit={settings.unit} />;
      case 'scenes': return <ScenesPage onAddScene={addScene} onToggleScene={toggleScene} scenes={scenes} />;
      case 'energy': return <EnergyPage onPeriodChange={setPeriod} period={period} />;
      case 'login': return <LoginPage onBack={() => setPage('home')} onSignedIn={() => setPage('home')} signedInEmail={email} />;
      case 'settings': return <SettingsPage email={email} onChange={updateSettings} onLogin={() => setPage('login')} onSignOut={signOut} settings={settings} />;
      case 'home':
      default: return <HomePage devices={devices} onShowDevices={() => setPage('devices')} onToggleDevice={toggleDevice} unit={settings.unit} />;
    }
  }
  return (
    <div className={`phone theme-${settings.theme}`}>
      {page !== 'login' && <AppHeader onProfile={() => setPage('settings')} page={page} />}
      {syncMessage && page !== 'login' && <p className="sync-message" role="status">{syncMessage}</p>}
      <main key={page}>{renderPage()}</main>
      {page !== 'login' && <BottomNavigation activePage={page} onNavigate={setPage} />}
    </div>
  );
}
