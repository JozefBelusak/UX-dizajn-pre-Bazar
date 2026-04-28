import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainPage from './pages/MainPage';
import VyberKategorie from './pages/VyberKategorie';
import NahrajFotky from './pages/NahrajFotky';
import Podrobnosti from './pages/Podrobnosti';
import Ukazka from './pages/Ukazka';
import Schvalenie from './pages/Schvalenie';
import Inzerat from './pages/Inzerat';
import { FormProvider } from './FormContext'; // Import the FormProvider

import './App.css';

function App() {
  return (
    <div className="App">
      <Router>
        <FormProvider> {/* Wrap routes with FormProvider */}
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/vyber_kategorie" element={<VyberKategorie />} />
            <Route path="/nahraj_fotky" element={<NahrajFotky />} />
            <Route path="/podrobnosti" element={<Podrobnosti />} />
            <Route path="/ukazka" element={<Ukazka />} />
            <Route path="/schvalenie" element={<Schvalenie />} />
            <Route path="/inzerat/:id" element={<Inzerat />} />
          </Routes>
        </FormProvider>
      </Router>
    </div>
  );
}

export default App;
