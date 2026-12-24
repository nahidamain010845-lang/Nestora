import { Home, Grid3X3, Circle, Sparkles, Clock3 } from 'lucide-react';
import { navigationItems } from '../data';

const icons = { home: Home, devices: Grid3X3, sensors: Circle, scenes: Sparkles, energy: Clock3 };

export function BottomNavigation({ activePage, onNavigate }) {
  return (
    <nav aria-label="Main navigation">
      {navigationItems.map(({ id, label }) => {
        const Icon = icons[id];
        return (
          <button
            aria-current={activePage === id ? 'page' : undefined}
            className={activePage === id ? 'selected' : ''}
            key={id}
            onClick={() => onNavigate(id)}
            type="button"
          >
            <span><Icon fill={id === 'scenes' && activePage === id ? 'currentColor' : 'none'} size={18} /></span>
            <small>{label}</small>
          </button>
        );
      })}
    </nav>
  );
}
