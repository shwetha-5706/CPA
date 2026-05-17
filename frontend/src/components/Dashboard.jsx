import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MapComponent from './MapComponent';
import PredictionForm from './PredictionForm';

const Dashboard = () => {
    const [stats, setStats] = useState({
        total_records: 0,
        high_risk_cases: 0,
        average_transaction: 0,
        risk_percentage: 0
    });

    const [heatmapData, setHeatmapData] = useState([]);
    const [predictionResult, setPredictionResult] = useState(null);
    const [loading, setLoading] = useState(true);

    const API_BASE_URL = 'http://127.0.0.1:5000';

    useEffect(() => {
        fetchStats();
        fetchHeatmapData();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/stats`);
            setStats(res.data);
        } catch (err) {
            console.error("Error fetching stats:", err);
        }
    };

    const fetchHeatmapData = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/heatmap-data`);
            setHeatmapData(res.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching heatmap:", err);
            setLoading(false);
        }
    };

    const handlePredict = async (formData) => {
        try {
            const res = await axios.post(`${API_BASE_URL}/predict`, formData);
            setPredictionResult(res.data);
        } catch (err) {
            console.error("Prediction error:", err);
            alert("Error generating prediction");
        }
    };

    return (
        <div className="dashboard-container">
            <div className="stats-row">
                <div className="stat-card">
                    <div className="stat-value">{stats.total_records.toLocaleString()}</div>
                    <div className="stat-label">Total Complaints Analyzed</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.high_risk_cases.toLocaleString()}</div>
                    <div className="stat-label">High Risk Zones Detected</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.risk_percentage}%</div>
                    <div className="stat-label">Critical Threat Percentage</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">${stats.average_transaction}</div>
                    <div className="stat-label">Avg. Incident Amount</div>
                </div>
            </div>

            <div className="dashboard-grid">
                <div className="card">
                    <h2>Predict Risk Level</h2>
                    <PredictionForm onPredict={handlePredict} />

                    {predictionResult && (
                        <div className={`result-card ${predictionResult.prediction === 1 ? 'result-high' : 'result-low'}`}>
                            <div className="result-title">
                                {predictionResult.prediction === 1 ? '⚠️ HIGH RISK DETECTED' : '✅ LOW RISK'}
                            </div>
                            <p>Model Confidence:</p>
                            <div className="confidence">{predictionResult.confidence.toFixed(2)}%</div>
                        </div>
                    )}
                </div>

                <div className="card">
                    <h2>Cybercrime Risk Heatmap</h2>
                    <p style={{ color: '#94a3b8', marginBottom: '1rem' }}>
                        Visualizing cybercrime hotspots across USA based on complaint data. Red zones indicate high-risk areas for cybercriminal cash withdrawals in cities like omaha Los Angel.
                    </p>
                    <div className="map-container">
                        {!loading ? (
                            <MapComponent heatmapData={heatmapData} />
                        ) : (
                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                                Loading Map Data...
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
