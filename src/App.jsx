import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';

// Pages
import Home from './pages/Home';
import CapitalIncrease from './pages/CapitalIncrease';
import Symmetry from './pages/Symmetry';
import Risk from './pages/Risk';
import LossManagement from './pages/LossManagement';
import Multiplier from './pages/Multiplier';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculator/capital-increase" element={<CapitalIncrease />} />
          <Route path="/calculator/symmetry" element={<Symmetry />} />
          <Route path="/calculator/risk" element={<Risk />} />
          <Route path="/calculator/loss-management" element={<LossManagement />} />
          <Route path="/calculator/multiplier" element={<Multiplier />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
