import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';

const Button = styled.button`
  padding:8px 12px;
  border-radius:8px;
  border: none;
  cursor:pointer;
`;

export default function ThemeToggle(){
  const { themeName, toggleTheme } = useTheme();
  return <Button onClick={toggleTheme}>{themeName === 'classic' ? 'Dark' : 'Classic'}</Button>;
}
