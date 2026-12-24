import { UserRound } from 'lucide-react';
import { pageInfo } from '../data';

export function AppHeader({ page, onProfile }) {
  const { title, description } = pageInfo[page] ?? pageInfo.home;
  return (
    <>
      <div className="status"><b>9:41</b><span className="island" /><span>● ▮▮</span></div>
      <header>
        <div><h1>{title}</h1><p>{description}</p></div>
        <button aria-label="Open settings" className="profile" onClick={onProfile} type="button"><UserRound size={21} /></button>
      </header>
    </>
  );
}
