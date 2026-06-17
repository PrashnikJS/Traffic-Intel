import { Incident, SeverityLevel } from './types';

const BANGALORE_LAT = 12.9716;
const BANGALORE_LNG = 77.5946;

const generateId = () => "INC-" + Math.random().toString(36).substring(2, 11).toUpperCase();

export const fetchIncidentsFromAPI = async (): Promise<Incident[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const count = 18;
  const incidents: Incident[] = [];

  const corridors = ['Outer Ring Road', 'Hosur Road', 'Tumkur Road', 'Bellary Road', 'Old Madras Road', 'Silk Board Junction', 'Koramangala 100ft'];
  const causes = ['Vehicle Breakdown', 'Construction', 'Potholes', 'Public Event', 'Accident', 'Waterlogging'];

  for (let i = 0; i < count; i++) {
    const lat = BANGALORE_LAT + (Math.random() - 0.5) * 0.15;
    const lng = BANGALORE_LNG + (Math.random() - 0.5) * 0.15;
    
    // Distribute severities to guarantee a mix
    let severity: SeverityLevel = 'Low';
    if (i < 4) severity = 'High';
    else if (i < 9) severity = 'Medium';
    
    const isHigh = severity === 'High';
    const isMedium = severity === 'Medium';

    const impactRadius = isHigh ? 1500 : isMedium ? 800 : 300;
    const populationImpact = isHigh ? Math.floor(Math.random() * 5000 + 2000) : isMedium ? Math.floor(Math.random() * 1500 + 500) : Math.floor(Math.random() * 300 + 50);

    const now = new Date();
    const timestamp = new Date(now.getTime() - Math.random() * 10000000).toISOString();

    const timeline = [
      { title: 'Detection', time: new Date(new Date(timestamp).getTime() - 300000).toLocaleTimeString(), description: 'Anomaly detected by traffic cameras.', isCompleted: true },
      { title: 'Verification', time: new Date(timestamp).toLocaleTimeString(), description: 'Confirmed by ground units.', isCompleted: true },
      { title: 'Response Initiated', time: new Date(new Date(timestamp).getTime() + 180000).toLocaleTimeString(), description: 'Units dispatched.', isCompleted: Math.random() > 0.5 },
      { title: 'Monitoring', time: 'Ongoing', isCompleted: false },
    ];

    const diversion_active = isHigh || (isMedium && Math.random() > 0.5);
    const waypoints = diversion_active ? [
      { lat, lng },
      { lat: lat + 0.01, lng: lng + 0.01 },
      { lat: lat + 0.02, lng: lng - 0.005 }
    ] : [];

    incidents.push({
      id: generateId(),
      type: Math.random() > 0.5 ? 'Unplanned' : 'Planned',
      cause: causes[Math.floor(Math.random() * causes.length)],
      location: { lat, lng },
      address: `${corridors[Math.floor(Math.random() * corridors.length)]}, Sector ${Math.floor(Math.random() * 99) + 1}`,
      timestamp,
      status: Math.random() > 0.2 ? 'Active' : 'Resolved',
      severity,
      impactRadius,
      populationImpact,
      timeline,
      recommendedMeasures: {
        manpower: isHigh ? Math.floor(Math.random() * 4 + 4) : isMedium ? 2 : 1,
        barricades: isHigh || isMedium,
        policeZones: [`Zone ${Math.floor(Math.random() * 10) + 1}`],
        signalModifications: isHigh ? 'Extend Green Light 30s' : isMedium ? 'Sync Signals' : 'Standard',
      },
      diversionPlan: {
        active: diversion_active,
        waypoints,
        estimatedTimeSaved: diversion_active ? Math.floor(Math.random() * 20 + 10) : 0,
      }
    });
  }

  return incidents;
};
