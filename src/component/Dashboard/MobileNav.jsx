// ============================================================================
// Mobile Navigation Component
// ============================================================================

import React from 'react';
import { Menu, X } from 'lucide-react';
import {
  Navbar as StyledNavbar,
  NavbarLogo,
  NavbarOrangeLogo,
  NavbarMenuButton,
  Overlay
} from './styles';

export const MobileNav = ({ isMobileOpen, setIsMobileOpen }) => {
  return (
    <>
      <StyledNavbar>
        <NavbarLogo>
          <NavbarOrangeLogo>🍊</NavbarOrangeLogo>
          OrangeFarm
        </NavbarLogo>
        <NavbarMenuButton onClick={() => setIsMobileOpen(!isMobileOpen)}>
          {isMobileOpen ? <X /> : <Menu />}
        </NavbarMenuButton>
      </StyledNavbar>
      <Overlay isOpen={isMobileOpen} onClick={() => setIsMobileOpen(false)} />
    </>
  );
};
