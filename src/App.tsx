import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CrosshairFrameNavigation from './components/CrosshairFrameNavigation';
import CiceroLanding from './components/CiceroLanding';
import CiceroDashboard from './components/CiceroDashboard';
import CiceroEditor from './components/CiceroEditor';

function App() {
  return (
    <Router>
      <CrosshairFrameNavigation />
      <Routes>
        <Route path="/" element={<CiceroLanding />} />
        <Route path="/dashboard" element={<CiceroDashboard />} />
        <Route path="/editor" element={<CiceroEditor />} />
      </Routes>
    </Router>
  );
}

export default App;