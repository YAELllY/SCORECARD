import './App.css';
import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useTheme } from './Context/ThemeContext';
import ToggleTheme from './Components/ToggleTheme';
import Security from './Security/security';
import Quality from './Quality/Quality';
import Delivery from './Delivery/Delivery';
import Cost from './Cost/Cost';
import Morale from './Morale/Morale';
import Environment from './Environment/Environment';
import Hero from './Inicio/PagPrincipal'; // Componente de la página principal
import Dashboard from './Dashboard/Dashboard'; // Componente del dashboard

// Componente para manejar las rutas de secciones con pestañas
function SectionRoute({ section }) {
  const [activeSection, setActiveSection] = useState(section);
  const location = useLocation();

  // Actualizar la sección activa según la ruta actual
  useEffect(() => {
    const path = location.pathname.split('/')[1];
    if (['security', 'quality', 'delivery', 'cost', 'morale', 'environment'].includes(path)) {
      setActiveSection(path);
    }
  }, [location]);

  // Componente para mostrar las secciones con pestañas
  const DashboardWithTabs = () => (
    <div className="dashboard">
      {/* Navigation Header */}
      <header className="nav-header">
        <div className="logo">S</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div>
            <h1>Dashboard 2025</h1>
            <div className="nav-tabs">
              <button
                className={activeSection === 'security' ? 'nav-tab active' : 'nav-tab'}
                onClick={() => setActiveSection('security')}
              >
                Security
              </button>
              <button
                className={activeSection === 'quality' ? 'nav-tab active' : 'nav-tab'}
                onClick={() => setActiveSection('quality')}
              >
                Quality
              </button>
              <button
                className={activeSection === 'delivery' ? 'nav-tab active' : 'nav-tab'}
                onClick={() => setActiveSection('delivery')}
              >
                Delivery
              </button>
              <button
                className={activeSection === 'cost' ? 'nav-tab active' : 'nav-tab'}
                onClick={() => setActiveSection('cost')}
              >
                Cost
              </button>
              <button
                className={activeSection === 'morale' ? 'nav-tab active' : 'nav-tab'}
                onClick={() => setActiveSection('morale')}
              >
                Morale
              </button>
              <button
                className={activeSection === 'environment' ? 'nav-tab active' : 'nav-tab'}
                onClick={() => setActiveSection('environment')}
              >
                Environment
              </button>
              <button
                className="nav-tab"
                onClick={() => window.location.href = '/'}
              >
                Home
              </button>
            </div>
          </div>
          <ToggleTheme />
        </div>
      </header>

      {/* Section Content */}
      {activeSection === 'security' ? <Security /> :
       activeSection === 'quality' ? <Quality /> :
       activeSection === 'delivery' ? <Delivery /> :
       activeSection === 'cost' ? <Cost /> :
       activeSection === 'morale' ? <Morale /> : <Environment />}
    </div>
  );

  return DashboardWithTabs();
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/security" element={<SectionRoute section="security" />} />
      <Route path="/quality" element={<SectionRoute section="quality" />} />
      <Route path="/delivery" element={<SectionRoute section="delivery" />} />
      <Route path="/cost" element={<SectionRoute section="cost" />} />
      <Route path="/morale" element={<SectionRoute section="morale" />} />
      <Route path="/environment" element={<SectionRoute section="environment" />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
