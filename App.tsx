
import React, { useState, useEffect } from 'react';
import { WeddingConfig, RSVP, AppState } from './types';
import { DEFAULT_CONFIG } from './constants';
import GuestView from './components/GuestView';
import AdminView from './components/AdminView';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [appState, setAppState] = useState<AppState>(() => {
    const saved = localStorage.getItem('wedding_app_state');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      config: DEFAULT_CONFIG,
      rsvps: []
    };
  });

  useEffect(() => {
    localStorage.setItem('wedding_app_state', JSON.stringify(appState));
  }, [appState]);

  const updateConfig = (newConfig: WeddingConfig) => {
    setAppState(prev => ({ ...prev, config: newConfig }));
  };

  const addRSVP = (rsvp: RSVP) => {
    setAppState(prev => ({ ...prev, rsvps: [rsvp, ...prev.rsvps] }));
  };

  // Simple hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      setIsAdmin(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (isAdmin) {
    return (
      <AdminView 
        config={appState.config} 
        rsvps={appState.rsvps} 
        onUpdateConfig={updateConfig} 
      />
    );
  }

  return (
    <GuestView 
      config={appState.config} 
      rsvps={appState.rsvps} 
      onAddRSVP={addRSVP} 
    />
  );
};

export default App;
