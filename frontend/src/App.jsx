import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import './index.css';

function App() {
    return (
        <div className="app-container">
            <header className="app-header">
                <h1>Cybercrime Predictive Analytics System</h1>
                <p>Forecasting Cash Withdrawal Locations for Proactive Cybercrime Intervention</p>
            </header>
            <main className="app-main">
                <Dashboard />
            </main>
        </div>
    );
}

export default App;
