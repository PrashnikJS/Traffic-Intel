import { create } from 'zustand';
import { Incident } from '../types';
import { fetchIncidentsFromAPI } from '../mockDataService';

interface IncidentState {
  incidents: Incident[];
  selectedIncident: Incident | null;
  searchQuery: string;
  filterSeverity: string;
  notifications: string[];
  selectIncident: (incident: Incident | null) => void;
  setSearchQuery: (query: string) => void;
  setFilterSeverity: (severity: string) => void;
  addNotification: (msg: string) => void;
  removeNotification: (index: number) => void;
  loadIncidents: () => Promise<void>;
}

export const useIncidentStore = create<IncidentState>((set) => ({
  incidents: [],
  selectedIncident: null,
  searchQuery: '',
  filterSeverity: 'All',
  notifications: ['System initialized.', 'Connecting to ML API...'],
  
  selectIncident: (incident) => set({ selectedIncident: incident }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilterSeverity: (severity) => set({ filterSeverity: severity }),
  
  addNotification: (msg) => set((state) => ({ notifications: [...state.notifications, msg] })),
  removeNotification: (index) => set((state) => ({
    notifications: state.notifications.filter((_, i) => i !== index)
  })),
  
  loadIncidents: async () => {
    try {
      const data = await fetchIncidentsFromAPI();
      set({ incidents: data });
      set((state) => ({ notifications: [...state.notifications, 'Successfully initialized Mock Data Engine.'] }));
    } catch (error) {
      set((state) => ({ notifications: [...state.notifications, 'Failed to load mock data.'] }));
    }
  }
}));
