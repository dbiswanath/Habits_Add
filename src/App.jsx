import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/HomePage';

function App() {
  return (
    <Router>
      <Home/>
    </Router>
  );
}

export default App;
