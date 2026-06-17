
import { useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { MapArea } from './components/MapArea';
import { IncidentDrawer } from './components/IncidentDrawer';
import { NotificationCenter } from './components/NotificationCenter';
import { useIncidentStore } from './store/useIncidentStore';

function App() {
  const loadIncidents = useIncidentStore(state => state.loadIncidents);

  useEffect(() => {
    loadIncidents();
  }, [loadIncidents]);

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden font-sans">
      <Sidebar />
      <div className="flex-1 relative">
        <NotificationCenter />
        <MapArea />
        <IncidentDrawer />
      </div>
    </div>
  );
}

export default App;
