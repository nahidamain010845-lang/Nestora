import { UserRound } from 'lucide-react';
import { pageInfo } from '../data';

export function AppHeader({ page }) {
  const { title, description } = pageInfo[page];
  return (
    <>
      <div className="status"><b>9:41</b><span className="island" /><span>● ▮▮</span></div>
      <header>
        <div><h1>{title}</h1><p>{description}</p></div>
        <button aria-label="Profile" className="profile" type="button"><UserRound size={21} /></button>
      </header>
    </>
  );
}
