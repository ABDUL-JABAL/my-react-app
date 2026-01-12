import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header'
import Sidebar from './components/Sidebar';
import Dashboard from './Pages/Dashboard';
import Settings from './Pages/Settings';
import NotFound from './Pages/NotFound';

function App() {
  return (
    <div className="dashboard">
      <Header />
      <div className="main">
        <Sidebar />
        <div className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;