import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Technology from './pages/Technology';
import Dashboard from './pages/Dashboard';
import DiseaseDetection from './pages/DiseaseDetection';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/disease-detection" element={<DiseaseDetection />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
