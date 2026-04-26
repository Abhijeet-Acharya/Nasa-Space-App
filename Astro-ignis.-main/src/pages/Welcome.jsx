import React from 'react';
import { Button, Card, Badge, GlowBox, AnimatedCounter } from '../components';
import '../styles/welcome.css';

const Welcome = () => {
  return (
    <div className="welcome-container">
      <div className="welcome-header">
        <h1 className="welcome-title">ASTRO-IGNIS</h1>
        <p className="welcome-subtitle">NASA Space Mission Control Dashboard</p>
      </div>

      <div className="welcome-grid">
        {/* Status Cards */}
        <GlowBox variant="cyan" intensity="medium">
          <div className="status-card">
            <h3>System Status</h3>
            <Badge variant="success">OPERATIONAL</Badge>
            <p className="status-value">All Systems Go</p>
          </div>
        </GlowBox>

        <GlowBox variant="magenta" intensity="medium">
          <div className="status-card">
            <h3>Mission Duration</h3>
            <AnimatedCounter value={4821} suffix="h" />
            <p className="status-label">Hours Active</p>
          </div>
        </GlowBox>

        <GlowBox variant="purple" intensity="medium">
          <div className="status-card">
            <h3>Data Processed</h3>
            <AnimatedCounter value={2543} suffix=" TB" />
            <p className="status-label">Terabytes</p>
          </div>
        </GlowBox>

        <GlowBox variant="cyan" intensity="medium">
          <div className="status-card">
            <h3>Satellites Connected</h3>
            <AnimatedCounter value={42} suffix="+" />
            <p className="status-label">Active Connections</p>
          </div>
        </GlowBox>
      </div>

      <div className="welcome-features">
        <h2>Features</h2>
        <div className="features-grid">
          <Card>
            <h4>Real-time Monitoring</h4>
            <p>Monitor spacecraft and mission data in real-time with advanced visualization.</p>
          </Card>

          <Card>
            <h4>Advanced Analytics</h4>
            <p>Analyze complex mission data with interactive charts and reports.</p>
          </Card>

          <Card>
            <h4>Team Communication</h4>
            <p>Stay connected with mission control team through integrated communication.</p>
          </Card>

          <Card>
            <h4>Data Management</h4>
            <p>Manage and organize mission critical data with secure storage.</p>
          </Card>
        </div>
      </div>

      <div className="welcome-actions">
        <Button variant="primary" size="lg">
          Launch Dashboard
        </Button>
        <Button variant="secondary" size="lg">
          Learn More
        </Button>
      </div>
    </div>
  );
};

export default Welcome;
