import React, { useState } from 'react';

const PredictionForm = ({ onPredict }) => {
    const [formData, setFormData] = useState({
        latitude: 40.7128,
        longitude: -74.0060,
        transaction_freq: 5,
        time_interval_hrs: 2,
        transaction_amount: 500
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onPredict(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Latitude</label>
                <input
                    type="number"
                    step="any"
                    name="latitude"
                    value={formData.latitude}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="form-group">
                <label>Longitude</label>
                <input
                    type="number"
                    step="any"
                    name="longitude"
                    value={formData.longitude}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="form-group">
                <label>Transaction Frequency (Count)</label>
                <input
                    type="number"
                    name="transaction_freq"
                    value={formData.transaction_freq}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="form-group">
                <label>Time Interval (Hours since last)</label>
                <input
                    type="number"
                    step="any"
                    name="time_interval_hrs"
                    value={formData.time_interval_hrs}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="form-group">
                <label>Transaction Amount ($)</label>
                <input
                    type="number"
                    step="any"
                    name="transaction_amount"
                    value={formData.transaction_amount}
                    onChange={handleChange}
                    required
                />
            </div>
            <button type="submit" className="submit-btn">Run Analytics Engine</button>
        </form>
    );
};

export default PredictionForm;
