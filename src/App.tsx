import { useState } from 'react';
import NavBar, { ViewKey } from './components/NavBar';
import Welcome from './components/Welcome';
import HouseGrid from './components/HouseGrid';
import CreditScoreCheck from './components/CreditScoreCheck';
import './App.css';

function App() {
  const [view, setView] = useState<ViewKey>('welcome');

  return (
    <div className="app">
      <NavBar active={view} onNavigate={setView} />
      <main className="app-main">
        {view === 'welcome' && <Welcome />}
        {view === 'houses' && <HouseGrid />}
        {view === 'credit' && <CreditScoreCheck />}
      </main>
    </div>
  );
}

export default App;
