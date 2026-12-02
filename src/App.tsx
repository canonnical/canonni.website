import './styles/App.css';

import { Grid, NavLinks, Socials, Typewriter } from './components';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <main>
      <Grid />
      <div className="center">
        <NavLinks />
        <Typewriter />
        <Socials />
      </div>
      <Analytics />
    </main>
  );
}
