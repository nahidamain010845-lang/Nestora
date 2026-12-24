import { useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { BottomNavigation } from './components/BottomNavigation';
import { initialDevices, initialScenes } from './data';
import HomePage from './pages/HomePage';
import DevicesPage from './pages/DevicesPage';
import SensorsPage from './pages/SensorsPage';
import ScenesPage from './pages/ScenesPage';
import EnergyPage from './pages/EnergyPage';

export default function App() {
  const [page, setPage] = useState('home');
  const [devices, setDevices] = useState(initialDevices);
  const [scenes, setScenes] = useState(initialScenes);
  const [search, setSearch] = useState('');
  const [period, setPeriod] = useState('This week');

  function toggleDevice(index) {
    setDevices(current => current.map((device, deviceIndex) => deviceIndex === index ? { ...device, on: !device.on } : device));
  }

  function toggleScene(index) {
    setScenes(current => current.map((scene, sceneIndex) => sceneIndex === index ? { ...scene, enabled: !scene.enabled } : scene));
  }

  function addScene() {
    setScenes(current => [{ name: 'New routine', when: 'Tap to customize', description: 'No actions added yet', icon: null, enabled: false }, ...current]);
  }

  function renderPage() {
    switch (page) {
      case 'devices': return <DevicesPage devices={devices} onSearch={setSearch} onToggleDevice={toggleDevice} search={search} />;
      case 'sensors': return <SensorsPage />;
      case 'scenes': return <ScenesPage onAddScene={addScene} onToggleScene={toggleScene} scenes={scenes} />;
      case 'energy': return <EnergyPage onPeriodChange={setPeriod} period={period} />;
      case 'home':
      default: return <HomePage devices={devices} onShowDevices={() => setPage('devices')} onToggleDevice={toggleDevice} />;
    }
  }

  return (
    <div className="phone">
      <AppHeader page={page} />
      <main key={page}>{renderPage()}</main>
      <BottomNavigation activePage={page} onNavigate={setPage} />
    </div>
  );
}
