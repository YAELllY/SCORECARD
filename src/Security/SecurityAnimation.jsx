import React from 'react';
import './SecurityAnimation.css';

const SecurityAnimation = () => {
  return (
    <div className="security-animation-container">
      <div className="security-animation">
        <div className="security-pulse">
          <div className="pulse-circle"></div>
          <div className="pulse-circle"></div>
          <div className="pulse-circle"></div>
        </div>

        <div className="security-center">
          <div className="shield-icon">🛡️</div>
          <div className="security-text">SECURE</div>
        </div>
      </div>

      <div className="security-stats">
        <div className="stat-item">
          <div className="stat-value">98%</div>
          <div className="stat-label">Secure</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">58.92%</div>
          <div className="stat-label">YTD</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">0</div>
          <div className="stat-label">Incidents</div>
        </div>
      </div>
    </div>
  );
};

export default SecurityAnimation;