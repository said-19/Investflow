import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import '../styles/signalCard.css';

const SignalCard = ({ socket }) => {
  const [signals, setSignals] = useState([]);
  const [following, setFollowing] = useState(new Set());

  useEffect(() => {
    // Écouter les nouveaux signaux
    socket.on('signal', (newSignal) => {
      setSignals(prev => [newSignal, ...prev].slice(0, 5));
    });

    // Charger quelques signaux initiaux de démonstration
    const demoSignals = [
      {
        id: 1,
        asset: 'BTC/USD',
        type: 'ACHAT',
        price: '35,420.50',
        confidence: 85,
        timestamp: new Date().toLocaleTimeString()
      },
      {
        id: 2,
        asset: 'ETH/USD',
        type: 'VENTE',
        price: '2,150.75',
        confidence: 78,
        timestamp: new Date().toLocaleTimeString()
      }
    ];
    setSignals(demoSignals);

    return () => {
      socket.off('signal');
    };
  }, [socket]);

  const toggleFollow = (signalId) => {
    setFollowing(prev => {
      const newFollowing = new Set(prev);
      if (newFollowing.has(signalId)) {
        newFollowing.delete(signalId);
      } else {
        newFollowing.add(signalId);
      }
      return newFollowing;
    });
  };

  return (
    <div className="signals-container">
      <h4>Derniers Signaux</h4>
      {signals.map(signal => (
        <div key={signal.id} className="signal-card">
          <div className="signal-header">
            <span className="asset-name">{signal.asset}</span>
            <span className={`signal-type ${signal.type.toLowerCase()}`}>
              {signal.type}
            </span>
          </div>
          <div className="signal-details">
            <div className="price-info">
              <span className="label">Prix</span>
              <span className="value">${signal.price}</span>
            </div>
            <div className="confidence-info">
              <span className="label">Confiance</span>
              <div className="confidence-bar">
                <div 
                  className="confidence-fill" 
                  style={{ width: `${signal.confidence}%` }}
                ></div>
              </div>
              <span className="confidence-value">{signal.confidence}%</span>
            </div>
          </div>
          <div className="signal-footer">
            <span className="timestamp">{signal.timestamp}</span>
            <button 
              className={`action-button ${following.has(signal.id) ? 'following' : ''}`}
              onClick={() => toggleFollow(signal.id)}
            >
              {following.has(signal.id) ? 'Suivi' : 'Suivre'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

SignalCard.propTypes = {
  socket: PropTypes.object.isRequired,
};

export default SignalCard;