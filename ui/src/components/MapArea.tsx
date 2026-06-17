import React from 'react';
import { MapContainer, TileLayer, Circle, Marker, Popup, Polyline, Tooltip } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useIncidentStore } from '../store/useIncidentStore';
import L from 'leaflet';

export const MapArea: React.FC = () => {
  const { incidents, selectIncident, selectedIncident } = useIncidentStore();

  return (
    <div className="flex-1 h-full relative z-0">
      <MapContainer 
        center={[12.9716, 77.5946]} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {incidents.map(inc => {
          const isSelected = selectedIncident?.id === inc.id;
          
          return (
            <React.Fragment key={inc.id}>
              {/* Inner Red Zone */}
              <Circle
                center={[inc.location.lat, inc.location.lng]}
                radius={inc.impactRadius * 0.3}
                pathOptions={{ color: '#FF3B30', fillColor: '#FF3B30', fillOpacity: 0.45 }}
                className={inc.severity === 'High' ? 'pulse-red-zone' : ''}
              >
                <Tooltip sticky>
                  <div className="text-xs">
                    <p className="font-bold text-criticalRed mb-1">CRITICAL ZONE</p>
                    <p>Radius: {Math.round(inc.impactRadius * 0.3)}m</p>
                    <p>Immediate evacuation required</p>
                  </div>
                </Tooltip>
              </Circle>
              
              {/* Middle Yellow Zone */}
              <Circle
                center={[inc.location.lat, inc.location.lng]}
                radius={inc.impactRadius * 0.7}
                pathOptions={{ color: '#FFC107', fillColor: '#FFC107', fillOpacity: 0.35 }}
              >
                <Tooltip sticky>
                  <div className="text-xs">
                    <p className="font-bold text-warningAmber mb-1">WARNING ZONE</p>
                    <p>Radius: {Math.round(inc.impactRadius * 0.7)}m</p>
                    <p>Restricted access</p>
                  </div>
                </Tooltip>
              </Circle>
              
              {/* Outer Green Zone */}
              <Circle
                center={[inc.location.lat, inc.location.lng]}
                radius={inc.impactRadius}
                pathOptions={{ color: '#22C55E', fillColor: '#22C55E', fillOpacity: 0.25 }}
              >
                <Tooltip sticky>
                  <div className="text-xs">
                    <p className="font-bold text-safeGreen mb-1">MONITORING ZONE</p>
                    <p>Radius: {inc.impactRadius}m</p>
                    <p>Outside primary blast impact</p>
                  </div>
                </Tooltip>
              </Circle>

              <Marker 
                position={[inc.location.lat, inc.location.lng]}
                eventHandlers={{ click: () => selectIncident(inc) }}
              >
                <Popup className="custom-popup">
                  <div className="p-1">
                    <h3 className="font-bold text-accentBlue">{inc.id}</h3>
                    <p className="text-sm">{inc.cause}</p>
                    <p className="text-xs text-gray-400 mt-1">Severity: {inc.severity}</p>
                  </div>
                </Popup>
              </Marker>

              {/* Draw alternate route if selected and active */}
              {isSelected && inc.diversionPlan.active && (
                <Polyline 
                  positions={inc.diversionPlan.waypoints.map(w => [w.lat, w.lng])}
                  pathOptions={{ color: '#00D4FF', weight: 4, dashArray: '10, 10' }}
                />
              )}
            </React.Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
};
