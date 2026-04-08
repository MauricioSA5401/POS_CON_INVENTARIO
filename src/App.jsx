import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import POS from './components/POS';
import Inventory from './components/Inventory';

function App() {
  const [currentView, setCurrentView] = useState('Punto de Venta');

  return (
    <div className="app-container">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="main-content">
        {currentView === 'Dashboard' && <Dashboard />}
        {currentView === 'Punto de Venta' && <POS />}
        {currentView === 'Inventario' && <Inventory />}
      </main>
    </div>
  );
}

export default App;
