import React from 'react';
import Spline from '@splinetool/react-spline';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="app-container">
      <div className="spline-wrapper">
        <Spline
          // Particles
          // scene="https://prod.spline.design/3VrbEEW-uKcC0tde/scene.splinecode"
          // Robot
          scene="https://prod.spline.design/NWgkuBB6WsOermxO/scene.splinecode"
        />
      </div>
    </div>
  );
};

export default App;
