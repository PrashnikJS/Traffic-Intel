import React from 'react';
import { useIncidentStore } from '../store/useIncidentStore';
import { StatCard } from './StatCard';
import { AlertTriangle, Activity, MapPin } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { incidents, searchQuery, setSearchQuery, filterSeverity, setFilterSeverity, selectIncident } = useIncidentStore();

  const activeIncidents = incidents.filter(i => i.status === 'Active');
  const highRiskCount = incidents.filter(i => i.severity === 'High').length;
  const popAtRisk = incidents.reduce((sum, i) => sum + (i.populationImpact || 0), 0);
  const responseTeams = incidents.reduce((sum, i) => sum + (i.recommendedMeasures?.manpower || 0), 0);

  const filteredIncidents = incidents.filter(i => {
    const matchesSearch = i.address.toLowerCase().includes(searchQuery.toLowerCase()) || i.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = filterSeverity === 'All' || i.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="w-80 h-full glass-panel flex flex-col z-20 shadow-2xl overflow-y-auto">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-xl font-bold text-accentBlue tracking-widest flex items-center gap-2">
          <Activity className="w-6 h-6" /> TRAFFIC INTEL
        </h1>
      </div>
      
      <div className="p-4 space-y-4">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <StatCard title="Active" value={activeIncidents.length} icon={<AlertTriangle className="w-6 h-6" />} colorClass="border-warningAmber" />
          <StatCard title="Critical" value={highRiskCount} icon={<AlertTriangle className="w-6 h-6" />} colorClass="border-criticalRed" />
          <StatCard title="Pop. Risk" value={popAtRisk > 1000 ? `${(popAtRisk/1000).toFixed(1)}k` : popAtRisk} icon={<Activity className="w-6 h-6" />} colorClass="border-accentBlue" />
          <StatCard title="Teams" value={responseTeams} icon={<MapPin className="w-6 h-6" />} colorClass="border-safeGreen" />
        </div>

        {/* Filters */}
        <div className="mt-6 space-y-3">
          <input 
            type="text" 
            placeholder="Search location or ID..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-accentBlue"
          />
          <div className="flex gap-2">
            {['All', 'High', 'Medium', 'Low'].map(sev => (
              <button 
                key={sev}
                onClick={() => setFilterSeverity(sev)}
                className={`flex-1 py-1 text-xs font-semibold rounded-md border ${filterSeverity === sev ? 'bg-gray-800 border-accentBlue text-accentBlue' : 'border-gray-700 text-gray-400 hover:border-gray-500'}`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        {/* Incident List */}
        <div className="mt-6 space-y-3">
          <h2 className="text-xs uppercase text-gray-500 font-bold tracking-wider">Recent Incidents</h2>
          {filteredIncidents.map(inc => (
            <div 
              key={inc.id}
              onClick={() => selectIncident(inc)}
              className="p-3 bg-gray-900/50 hover:bg-gray-800 border border-gray-800 rounded-lg cursor-pointer transition-colors"
            >
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs text-accentBlue">{inc.id}</span>
                <span className={`text-[10px] uppercase px-2 py-0.5 rounded-full font-bold
                  ${inc.severity === 'High' ? 'bg-criticalRed/20 text-criticalRed border border-criticalRed/50' : 
                    inc.severity === 'Medium' ? 'bg-warningAmber/20 text-warningAmber border border-warningAmber/50' : 
                    'bg-safeGreen/20 text-safeGreen border border-safeGreen/50'}`}>
                  {inc.severity}
                </span>
              </div>
              <p className="text-sm font-semibold text-white mt-1">{inc.cause}</p>
              <p className="text-xs text-gray-400 flex items-center gap-1 mt-2">
                <MapPin className="w-3 h-3" /> {inc.address}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
