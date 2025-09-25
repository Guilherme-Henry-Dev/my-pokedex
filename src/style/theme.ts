import type { DefaultTheme } from 'styled-components';

export const classicTheme: DefaultTheme = {
  name: 'classic',
  colors: {
    background: '#F7F6F2', 
    surface: '#FFFFFF',
    primary: '#FFCB05', 
    accent: '#3B4CCA',  
    text: '#2B2B2B',
    muted: '#7A7A7A',
    pokeball: 'linear-gradient(180deg,#ff3b30 0%, #ffcb05 55%)'
  },
  radii: {
    card: '12px'
  }
};

export const darkTheme: DefaultTheme = {
  name: 'dark',
  colors: {
    background: '#0E1226',
    surface: '#121426',
    primary: '#FFD43B',
    accent: '#7E9BFF',
    text: '#E8EAF6',
    muted: '#9AA0C0',
    pokeball: 'linear-gradient(180deg,#cc2b2b 0%, #ffb347 55%)'
  },
  radii: {
    card: '12px'
  }
};
