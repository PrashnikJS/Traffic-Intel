export type SeverityLevel = 'High' | 'Medium' | 'Low';

export interface Location {
  lat: number;
  lng: number;
}

export interface TimelineEvent {
  title: string;
  time: string;
  description?: string;
  isCompleted: boolean;
}

export interface Incident {
  id: string;
  type: string;
  cause: string;
  location: Location;
  address: string;
  timestamp: string;
  status: 'Active' | 'Resolved' | 'Closed';
  severity: SeverityLevel;
  impactRadius: number; // in meters
  populationImpact: number; // estimated people affected
  timeline: TimelineEvent[];
  recommendedMeasures: {
    manpower: number;
    barricades: boolean;
    policeZones: string[];
    signalModifications: string;
  };
  diversionPlan: {
    active: boolean;
    waypoints: Location[];
    estimatedTimeSaved: number;
  };
}
