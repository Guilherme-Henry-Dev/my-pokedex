import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import PokemonDetail from './pages/PokemonDetail';
import { AppThemeProvider } from './contexts/ThemeContext';
import { GlobalStyle } from './style/global';

const App: React.FC = () => (
  <AppThemeProvider>
    <GlobalStyle />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
      </Routes>
    </BrowserRouter>
  </AppThemeProvider>
);

export default App;
