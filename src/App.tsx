import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WorkingApp } from './components/WorkingApp';
import ColorBlindnessTest from './components/ColorBlindnessTest';

function App() {
  console.log('🚀 App component rendering...');

  return (
    <Router>
      <Routes>
        <Route path="/" element={<WorkingApp />} />
        <Route path="/color-vision-test" element={<ColorBlindnessTest />} />
      </Routes>
    </Router>
  );
}

export default App;