import { Sparkles, Snowflake, Fan, Tv, Sun, Lightbulb, House, Moon, Flame } from 'lucide-react';

export const initialDevices = [
  { name: 'Living room lights', room: 'Living room', icon: Sparkles, tone: 'amber', on: true },
  { name: 'Air conditioner', room: 'Bedroom · 22°C', icon: Snowflake, tone: 'blue', on: true },
  { name: 'Ceiling fan', room: 'Kitchen', icon: Fan, tone: 'mint', on: false },
  { name: 'Smart television', room: 'Living room', icon: Tv, tone: 'lilac', on: false },
  { name: 'Porch light', room: 'Outdoor', icon: Sun, tone: 'amber', on: true },
  { name: 'Desk lamp', room: 'Study room', icon: Lightbulb, tone: 'blue', on: true },
];

export const initialScenes = [
  { name: 'Good morning', when: 'Every day · 7:00 AM', description: 'Lights on · Set AC to 24°C', icon: Sun, enabled: true },
  { name: 'Away mode', when: 'When everyone leaves', description: 'Turn off lights · Eco mode', icon: House, enabled: true },
  { name: 'Good night', when: 'Every day · 10:30 PM', description: 'Lights off · Enable hallway sensor', icon: Moon, enabled: true },
  { name: 'Cool down', when: 'When temperature > 27°C', description: 'Turn on living room fan', icon: Flame, enabled: false },
];

export const navigationItems = [
  { id: 'home', label: 'Home' },
  { id: 'devices', label: 'Devices' },
  { id: 'sensors', label: 'Sensors' },
  { id: 'scenes', label: 'Scenes' },
  { id: 'energy', label: 'Energy' },
];

export const pageInfo = {
  home: { title: 'สวัสดีตอนเช้า', description: 'วันนี้บ้านของคุณน่าอยู่ขึ้นอีกนิดนะ' },
  devices: { title: 'Devices', description: 'Tap a switch to control your home.' },
  sensors: { title: 'Sensors', description: 'Live readings from around your home.' },
  scenes: { title: 'Smart scenes', description: 'Set a routine for every moment.' },
  energy: { title: 'Energy usage', description: "Track your home's electricity use." },
  login: { title: 'Welcome home', description: 'Sign in to manage your smart home.' },
  settings: { title: 'Settings', description: 'Make Nestora feel like home.' },
};
