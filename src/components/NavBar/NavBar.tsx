import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { NavBarProps } from './NavBar.types';

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #0d47a1;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
`;

const Inner = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  max-width: 1100px;
  min-height: 64px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Brand = styled(NavLink)`
  color: #ffffff;
  font-size: 20px;
  font-weight: 700;
  text-decoration: none;
`;

const MenuButton = styled.button`
  display: none;
  padding: 6px 12px;
  border: 2px solid #ffffff;
  border-radius: 6px;
  background: none;
  color: #ffffff;
  font-size: 16px;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const Links = styled.ul<{ $open: boolean }>`
  display: flex;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;

  a {
    display: block;
    padding: 8px 14px;
    border-radius: 6px;
    color: #e3f2fd;
    font-weight: 600;
    text-decoration: none;
  }

  a:hover {
    background-color: rgba(255, 255, 255, 0.15);
  }

  a.active {
    background-color: #ffffff;
    color: #0d47a1;
  }

  @media (max-width: 768px) {
    display: ${(props) => (props.$open ? 'flex' : 'none')};
    flex-direction: column;
    width: 100%;
    padding-bottom: 12px;
  }
`;

export const NavBar = ({ brand = 'My Portfolio', links = [] }: NavBarProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Nav aria-label="Main navigation">
      <Inner>
        <Brand to="/" onClick={() => setOpen(false)}>
          {brand}
        </Brand>
        <MenuButton
          type="button"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          Menu
        </MenuButton>
        <Links $open={open}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === '/'} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </Links>
      </Inner>
    </Nav>
  );
};
