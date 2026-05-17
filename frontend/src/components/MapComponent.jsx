import React, { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';

// Helper component to update map bounds when data changes
const MapBoundsUpdater = ({ data }) => {
    const map = useMap();
    useEffect(() => {
        if (data && data.length > 0) {
            // Find bounds of all points
            const lats = data.map(d => d.latitude);
            const lngs = data.map(d => d.longitude);
            const bounds = [
                [Math.min(...lats), Math.min(...lngs)],
                [Math.max(...lats), Math.max(...lngs)]
            ];
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [data, map]);
    return null;
};

const MapComponent = ({ heatmapData }) => {
    // Default center — India
    const defaultCenter = [20.5937, 78.9629];

    return (
        <MapContainer
            center={defaultCenter}
            zoom={5}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />

            {heatmapData.map((point, index) => {
                // Calculate dynamic properties based on risk score or just make all high risks red
                const riskScore = point.risk_score || 80;
                const radius = Math.max(5, riskScore / 5);
                const opacity = Math.min(1, riskScore / 100);

                return (
                    <CircleMarker
                        key={index}
                        center={[point.latitude, point.longitude]}
                        radius={radius}
                        fillColor="#ef4444" // Danger color
                        color="#b91c1c"
                        weight={1}
                        opacity={0.8}
                        fillOpacity={opacity}
                    >
                        <Popup>
                            <div style={{ color: '#0f172a', fontWeight: '500' }}>
                                <p style={{ margin: '0 0 5px', borderBottom: '1px solid #cbd5e1', paddingBottom: '3px' }}>
                                    Risk Hotspot
                                </p>
                                <p style={{ margin: 0, fontSize: '12px' }}>Lat: {point.latitude.toFixed(4)}</p>
                                <p style={{ margin: 0, fontSize: '12px' }}>Lng: {point.longitude.toFixed(4)}</p>
                                {point.risk_score && (
                                    <p style={{ margin: '5px 0 0', fontWeight: 'bold', color: '#dc2626' }}>
                                        Risk Score: {point.risk_score.toFixed(1)}
                                    </p>
                                )}
                            </div>
                        </Popup>
                    </CircleMarker>
                );
            })}

            {heatmapData && heatmapData.length > 0 && <MapBoundsUpdater data={heatmapData} />}
        </MapContainer>
    );
};

export default MapComponent;
