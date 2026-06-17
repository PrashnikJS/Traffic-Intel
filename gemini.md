# Gemini Protocol Data

## JSON Data Schema

### Input Shape (Event Features)
```json
{
  "event_type": "string (unplanned | planned)",
  "event_cause": "string",
  "start_datetime": "datetime",
  "latitude": "float",
  "longitude": "float",
  "corridor": "string",
  "zone": "string",
  "junction": "string",
  "requires_road_closure": "boolean",
  "priority": "string"
}
```

### Output Shape (Target Payload & UI Delivery)
```json
{
  "forecast_impact_severity": "string (High | Medium | Low)",
  "recommended_measures": {
    "manpower_count": "integer",
    "barricades_required": "boolean",
    "traffic_police_deployment_zones": "list[string]",
    "signal_timing_modifications": "string"
  },
  "diversion_plan": {
    "active": "boolean",
    "alternate_route_waypoints": "list[dict(lat, lon)]",
    "estimated_time_saved_mins": "integer"
  },
  "ui_metadata": {
    "event_coordinates": {"lat": "float", "lon": "float"},
    "event_type": "string"
  }
}
```

## Maintenance Log
- **2026-06-17:** Initialized schema based on Astram event dataset EDA.
- **2026-06-17:** Updated Output Shape to include actionable measures (manpower, barricades), alternate routing coordinates, and UI metadata based on user feedback.
