import React from 'react';
import styled from 'styled-components';
import ThemeToggle from './ThemeToggle';
import { Link } from 'react-router-dom';

const Wrap = styled.header`
  display:flex; align-items:center; justify-content:space-between;
  padding:16px 24px;
  border-bottom: 1px solid ${({theme})=>theme.colors.accent}22;
`;

export default function Header(){
  return (
    <Wrap>
      <Link to="/" style={{display:'flex',alignItems:'center',gap:12}}>
        <div style={{width:44,height:44, borderRadius:10, background: 'var(--pokeball)' }} aria-hidden />
        <h2 style={{margin:0}}>PokeQuest</h2>
      </Link>
      <ThemeToggle />
    </Wrap>
  );
}
