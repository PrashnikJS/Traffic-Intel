import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIncidentStore } from '../store/useIncidentStore';
import { X, Clock, AlertTriangle, ShieldAlert, Route } from 'lucide-react';

export const IncidentDrawer: React.FC = () => {
  const { selectedIncident, selectIncident } = useIncidentStore();

  return (
    <AnimatePresence>
      {selectedIncident && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute right-0 top-0 h-full w-96 glass-panel z-30 shadow-2xl overflow-y-auto border-l border-gray-800"
        >
          <div className="p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">{selectedIncident.id}</h2>
                <p className="text-gray-400 text-sm mt-1">{selectedIncident.type} - {selectedIncident.cause}</p>
              </div>
              <button 
                onClick={() => selectIncident(null)}
                className="p-2 bg-gray-800 hover:bg-gray-700 rounded-full text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Severity Tag */}
            <div className={`p-4 rounded-xl border mb-6 ${
              selectedIncident.severity === 'High' ? 'bg-criticalRed/10 border-criticalRed/50' :
              selectedIncident.severity === 'Medium' ? 'bg-warningAmber/10 border-warningAmber/50' :
              'bg-safeGreen/10 border-safeGreen/50'
            }`}>
              <div className="flex items-center gap-3">
                <ShieldAlert className={`w-8 h-8 ${
                  selectedIncident.severity === 'High' ? 'text-criticalRed' :
                  selectedIncident.severity === 'Medium' ? 'text-warningAmber' : 'text-safeGreen'
                }`} />
                <div>
                  <p className="text-sm text-gray-400 font-semibold uppercase tracking-widest">Impact Severity</p>
                  <p className="text-xl font-bold text-white">{selectedIncident.severity}</p>
                </div>
              </div>
            </div>

            {/* Risk Assessment */}
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" /> Risk Assessment
                </h3>
                <div className="bg-gray-900 rounded-xl p-4 space-y-3 border border-gray-800">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Blast Radius</span>
                    <span className="font-bold text-white">{selectedIncident.impactRadius}m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Pop. at Risk (est)</span>
                    <span className="font-bold text-accentBlue">{selectedIncident.populationImpact.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Actionable Measures */}
              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4" /> Recommended Response
                </h3>
                <div className="bg-gray-900 rounded-xl p-4 space-y-3 border border-gray-800">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Manpower Deployment</span>
                    <span className="font-bold text-accentBlue">{selectedIncident.recommendedMeasures.manpower} Units</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Barricading</span>
                    <span className={`font-bold ${selectedIncident.recommendedMeasures.barricades ? 'text-criticalRed' : 'text-gray-500'}`}>
                      {selectedIncident.recommendedMeasures.barricades ? 'REQUIRED' : 'NONE'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Signal Override</span>
                    <span className="font-bold text-warningAmber text-right w-1/2">{selectedIncident.recommendedMeasures.signalModifications}</span>
                  </div>
                </div>
              </div>

              {/* Diversion Plan */}
              {selectedIncident.diversionPlan.active && (
                <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Route className="w-4 h-4" /> Diversion Plan Active
                  </h3>
                  <div className="bg-accentBlue/10 border border-accentBlue/30 rounded-xl p-4">
                    <p className="text-accentBlue font-semibold text-sm">Alternate route calculated.</p>
                    <p className="text-white text-2xl font-bold mt-2">-{selectedIncident.diversionPlan.estimatedTimeSaved} mins</p>
                    <p className="text-gray-400 text-xs mt-1">Estimated time saved vs congestion.</p>
                  </div>
                </div>
              )}

              {/* Timeline */}
              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Timeline
                </h3>
                <div className="border-l-2 border-gray-800 ml-2 space-y-4 py-2">
                  {selectedIncident.timeline?.map((event, idx) => (
                    <div key={idx} className="relative pl-4">
                      <div className={`absolute w-2 h-2 rounded-full -left-[5px] top-1.5 ${event.isCompleted ? 'bg-accentBlue' : 'bg-gray-600'}`} />
                      <p className={`text-sm font-semibold ${event.isCompleted ? 'text-white' : 'text-gray-400'}`}>{event.title}</p>
                      <p className="text-xs text-gray-500">{event.time} {event.description && `- ${event.description}`}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
