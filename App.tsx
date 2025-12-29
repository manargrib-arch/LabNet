
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer, MedicalAssistant } from './components/Layout';
import { Home } from './pages/Home';
import { LabSearch } from './pages/LabSearch';
import { AnalysisGuide } from './pages/AnalysisGuide';
import { PatientPortal } from './pages/PatientPortal';
import { DoctorDashboard } from './pages/DoctorDashboard';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<LabSearch />} />
            <Route path="/guide" element={<AnalysisGuide />} />
            <Route path="/portal" element={<PatientPortal />} />
            <Route path="/doctor" element={<DoctorDashboard />} />
          </Routes>
        </main>
        <Footer />
        <MedicalAssistant />
      </div>
    </Router>
  );
};

export default App;
