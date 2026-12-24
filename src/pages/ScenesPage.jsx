import { Sparkles } from 'lucide-react';
import { ToggleSwitch } from '../components/ToggleSwitch';

export default function ScenesPage({ scenes, onAddScene, onToggleScene }) {
  return (
    <>
      <section className="hero scene-hero"><small>AUTOMATION</small><h2>Your home, on autopilot.</h2><p>Simple routines make life easier.</p></section>
      <div className="section-title"><h2>My routines</h2><button className="link" onClick={onAddScene} type="button">＋ Add</button></div>
      <div className="scene-list">
        {scenes.map((scene, index) => {
          const Icon = scene.icon || Sparkles;
          return (
            <article className="scene card" key={`${scene.name}-${index}`}>
              <span className="icon amber"><Icon size={22} /></span>
              <div><b>{scene.name}</b><strong>{scene.when}</strong><small>{scene.description}</small></div>
              <ToggleSwitch checked={scene.enabled} onChange={() => onToggleScene(index)} label={`Toggle ${scene.name}`} />
            </article>
          );
        })}
      </div>
      <aside className="tip">Tip: Start with one routine and customize it later.</aside>
    </>
  );
}
