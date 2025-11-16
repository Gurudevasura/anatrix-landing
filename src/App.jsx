
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Landing from './components/Landing';
import Who_are from './components/Who_are';
import Saletrix from './components/Saletrix';
import Marketrix from './components/Marketrix';
import Logistrix from './components/Logistrix';
import Sctrix from './components/Sctrix';
import Optrix from './components/Optrix';
import Humatrix from './components/Humatrix';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/who_are" element={<Who_are />} />
            <Route path="/saletrix" element={<Saletrix />} />
            <Route path="/marketrix" element={<Marketrix />} />
            <Route path="/logistrix" element={<Logistrix />} />
            <Route path="/optrix" element={<Optrix />} />
            <Route path="/humatrix" element={<Humatrix />} />
            <Route path="/sctrix" element={<Sctrix />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;