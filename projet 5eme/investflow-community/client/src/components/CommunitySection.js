import React, { useState, useEffect } from 'react';
import '../styles/community.css';
import Chat from './Chat';
import SignalCard from './SignalCard';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

const CommunitySection = () => {
  const [userCount, setUserCount] = useState(0);
  const [marketStats, setMarketStats] = useState({
    average: '+2.45%',
    trend: 'Haussière'
  });

  useEffect(() => {
    socket.on('userCount', (count) => {
      setUserCount(count);
    });

    // Simuler les mises à jour du marché
    const interval = setInterval(() => {
      const change = (Math.random() * 4 - 2).toFixed(2);
      const trend = parseFloat(change) > 0 ? 'Haussière' : 'Baissière';
      setMarketStats({
        average: `${change}%`,
        trend
      });
    }, 5000);

    return () => {
      socket.off('userCount');
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="community-section">
      <h2>Communauté InvestFlow</h2>
      <div className="user-count">
        {userCount} trader{userCount > 1 ? 's' : ''} en ligne
      </div>
      <div className="community-details">
        <div className="community-card chat-section">
          <h3>Échanger avec d'autres traders</h3>
          <Chat />
        </div>
        <div className="community-card analysis-section">
          <h3>Moyenne / Basse</h3>
          <div className="trading-stats">
            <div className="stat-item">
              <h4>Moyenne du marché</h4>
              <div className={`stat-value ${parseFloat(marketStats.average) > 0 ? 'positive' : 'negative'}`}>
                {marketStats.average}
              </div>
            </div>
            <div className="stat-item">
              <h4>Tendance actuelle</h4>
              <div className={`stat-value ${marketStats.trend === 'Haussière' ? 'positive' : 'negative'}`}>
                {marketStats.trend}
              </div>
            </div>
          </div>
          <SignalCard socket={socket} />
        </div>
      </div>
    </div>
  );
};

export default CommunitySection;