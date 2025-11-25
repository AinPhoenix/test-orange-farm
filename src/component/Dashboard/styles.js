// ============================================================================
// Dashboard Styled Components
// ============================================================================

import styled from 'styled-components';
import { Search, ChevronDown } from 'lucide-react';

// ============================================================================
// Layout Components
// ============================================================================

export const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background: #F0F0F0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  
  @media (max-width: 768px) {
    flex-direction: column;
    position: relative;
  }
`;

export const Sidebar = styled.div`
  width: ${props => props.isMinimized ? '80px' : '280px'};
  background: white;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  height: calc(100vh - 32px);
  position: sticky;
  top: 16px;
  margin: 16px;
  transition: width 0.3s ease;
  
  @media (max-width: 1440px) {
    width: ${props => props.isMinimized ? '75px' : '260px'};
  }
  
  @media (max-width: 1200px) {
    width: ${props => props.isMinimized ? '70px' : '240px'};
  }
  
  @media (max-width: 1024px) {
    width: ${props => props.isMinimized ? '70px' : '220px'};
    margin: 12px;
    height: calc(100vh - 24px);
  }
  
  @media (max-width: 900px) {
    width: ${props => props.isMinimized ? '65px' : '200px'};
  }
  
  @media (max-width: 768px) {
    position: fixed;
    left: 0;
    top: 70px;
    width: 280px;
    height: calc(100vh - 70px);
    margin: 0;
    border-radius: 0;
    z-index: 999;
    transform: translateX(${props => props.isMobileOpen ? '0' : '-100%'});
    transition: transform 0.3s ease;
    box-shadow: 2px 0 8px rgba(0,0,0,0.15);
  }
`;

export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 24px 20px;
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 600;
  color: black;
  white-space: nowrap;
  overflow: hidden;
`;

export const ToggleButton = styled.button`
  background: #F0F0F0;
  border: none;
  width: 50px;
  height: 50px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: absolute;
  right: -20px;
  bottom: 150px;
  z-index: 1000;
  color: black;
  outline: none;
  
  &:focus {
    outline: none;
  }
  
  &:active {
    outline: none;
  }
  
  svg {
    width: 16px;
    height: 16px;
  }
  
  @media (max-width: 1024px) {
    display: none;
  }
`;

export const OrangeLogo = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  background: linear-gradient(135deg, #ff9500 0%, #ffb347 100%);
  box-shadow: 0 4px 12px rgba(255, 149, 0, 0.3);
`;

// ============================================================================
// Navigation Components
// ============================================================================

export const SearchBox = styled.div`
  margin: 0 16px 20px;
  position: relative;
  display: ${props => props.isMinimized ? 'none' : 'block'};
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 12px 12px 12px 40px;
  border: 1px solid #f0f0f0;
  border-radius: 24px;
  font-size: 14px;
  outline: none;
  transition: all 0.2s ease;
  box-sizing: border-box;
  
  &:focus {
    border-color: #ff9500;
    background: white;
    box-shadow: 0 0 0 3px rgba(255, 149, 0, 0.1);
  }
  
  &::placeholder {
    color: #aaa;
  }
`;

export const SearchIcon = styled(Search)`
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #aaa;
  width: 18px;
  height: 18px;
`;

export const NavMenu = styled.nav`
  flex: 1;
  padding: 0 16px;
  overflow-y: auto;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #e0e0e0;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: #ccc;
  }
  
  @media (max-width: 768px) {
    overflow-y: visible;
    padding: 0 12px;
  }
`;

export const NavItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  margin-bottom: 6px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: ${props => props.active ? '#ff9500' : '#666'};
  background: ${props => props.active ? '#fff7ed' : 'transparent'};
  transition: all 0.2s ease;
  justify-content: ${props => props.isMinimized ? 'center' : 'flex-start'};
  
  &:hover {
    background: ${props => props.active ? '#fff7ed' : '#f9f9f9'};
    transform: translateX(2px);
  }
  
  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
  }
  
  span {
    display: ${props => props.isMinimized ? 'none' : 'inline'};
  }
`;

export const NavItemWithDropdown = styled(NavItem)`
  justify-content: space-between;
  align-items: center;
`;

export const DropdownContent = styled.div`
  margin-left: 32px;
  margin-top: 4px;
  margin-bottom: 8px;
  padding-left: 12px;
  display: ${props => props.isOpen ? 'block' : 'none'};
  animation: ${props => props.isOpen ? 'slideDown 0.2s ease' : 'none'};
  
  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const DropdownItem = styled.div`
  text-align: left;
  padding: 8px 12px;
  font-size: 13px;
  color: #666;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: #f9f9f9;
    color: #ff9500;
    padding-left: 16px;
  }
`;

export const ChevronIcon = styled(ChevronDown)`
  width: 16px;
  height: 16px;
  transition: transform 0.2s ease;
  transform: ${props => props.isOpen ? 'rotate(180deg)' : 'rotate(0deg)'};
`;

// ============================================================================
// User Section Components
// ============================================================================

export const UserSection = styled.div`
  padding: 16px 16px 20px;
`;

export const UserProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  padding: 12px;
  border-radius: 12px;
  background: white;
  justify-content: ${props => props.isMinimized ? 'center' : 'flex-start'};
  
  > div:not(:first-child) {
    display: ${props => props.isMinimized ? 'none' : 'block'};
  }
  
  @media (max-width: 768px) {
    justify-content: flex-start;
    
    > div:not(:first-child) {
      display: block;
    }
  }
`;

export const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 16px;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
  background-image: ${props => props.image ? `url(${props.image})` : 'none'};
  background-size: cover;
  background-position: center;
`;

export const UserInfo = styled.div`
  text-align: left; 
  h4 {
    margin: 0 0 4px 0;
    font-size: 14px;
    font-weight: 600;
    color: #333;
  }
`;

export const Badge = styled.span`
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  color: #885300;
  padding: 3px 10px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  box-shadow: 0 2px 4px rgba(255, 215, 0, 0.3);
`;

// ============================================================================
// Main Content & Cards Components
// ============================================================================

export const MainContent = styled.div`
  flex: 1;
  padding: 32px;
  overflow-y: auto;
  
  @media (max-width: 1440px) {
    padding: 28px;
  }
  
  @media (max-width: 1200px) {
    padding: 24px;
  }
  
  @media (max-width: 1024px) {
    padding: 20px;
  }
  
  @media (max-width: 900px) {
    padding: 18px;
  }
  
  @media (max-width: 768px) {
    padding: 86px 16px 16px;
  }
  
  @media (max-width: 600px) {
    padding: 86px 14px 14px;
  }
  
  @media (max-width: 480px) {
    padding: 86px 12px 12px;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
  
  @media (max-width: 1440px) {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
    margin-bottom: 28px;
  }
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 18px;
    margin-bottom: 26px;
  }
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 16px;
    margin-bottom: 24px;
  }
  
  @media (max-width: 900px) {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 14px;
    margin-bottom: 22px;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
    margin-bottom: 20px;
  }
  
  @media (max-width: 600px) {
    gap: 14px;
    margin-bottom: 18px;
  }
`;

export const Card = styled.div`
  text-align: left;
  background: white;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  transition: all 0.3s ease;
  border: 1px solid #f5f5f5;
  
  &:hover {
    box-shadow: 0 8px 24px rgba(0,0,0,0.12);
    transform: translateY(-2px);
  }
  
  @media (max-width: 1440px) {
    padding: 26px;
  }
  
  @media (max-width: 1200px) {
    padding: 24px;
  }
  
  @media (max-width: 1024px) {
    padding: 22px;
    border-radius: 14px;
  }
  
  @media (max-width: 900px) {
    padding: 20px;
    border-radius: 13px;
  }
  
  @media (max-width: 768px) {
    padding: 20px;
    border-radius: 12px;
  }
  
  @media (max-width: 600px) {
    padding: 18px;
    border-radius: 11px;
  }
  
  @media (max-width: 480px) {
    padding: 16px;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  
  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`;

export const CardTitle = styled.h3`
  margin: 0;
  font-size: 15px;
  font-weight: 800;
  color: #080808ff;
  letter-spacing: -0.01em;
  margin-bottom: 12px;
`;

export const MetricValue = styled.div`
  font-size: 52px;
  font-weight: 400;
  margin: 16px 0 0 0;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #1a1a1a;
  letter-spacing: -0.02em;
  
  @media (max-width: 1200px) {
    font-size: 48px;
  }
  
  @media (max-width: 1024px) {
    font-size: 44px;
  }
  
  @media (max-width: 900px) {
    font-size: 40px;
  }
  
  @media (max-width: 768px) {
    font-size: 40px;
  }
  
  @media (max-width: 600px) {
    font-size: 36px;
    gap: 10px;
  }
  
  @media (max-width: 480px) {
    font-size: 32px;
    gap: 8px;
    
    svg {
      width: 24px !important;
      height: 24px !important;
    }
  }
`;

export const MetricLabel = styled.div`
  font-size: 14px;
  color: #888;
  margin-bottom: 30px;
  line-height: 1.5;
`;

export const Link = styled.a`
  color: #CD7F32;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s ease;
  
  &:hover {
    color: #ff8000;
    gap: 8px;
  }
`;

export const ProgressRing = styled.svg`
  width: 140px;
  height: 140px;
  margin: 0 auto;
  display: block;
  
  @media (max-width: 480px) {
    width: 100px;
    height: 100px;
    
    text {
      font-size: 24px !important;
    }
  }
`;

// ============================================================================
// Customer List Components
// ============================================================================

export const CustomerList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const CustomerItem = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  border-radius: 12px;
  transition: all 0.2s ease;
  cursor: pointer;
  
  &:hover {
    background: #fff5e0;
    transform: translateX(4px);
  }
`;

export const CustomerAvatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${props => props.color || '#ccc'};
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.2s ease;
  background-image: ${props => props.image ? `url(${props.image})` : 'none'};
  background-size: cover;
  background-position: center;
  
  ${CustomerItem}:hover & {
    transform: scale(1.05);
  }
`;

export const CustomerInfo = styled.div`
  flex: 1;
  
  h4 {
    margin: 0 0 4px 0;
    font-size: 14px;
    font-weight: 600;
    color: black;
  }
  
  p {
    margin: 0;
    font-size: 13px;
    color: black;
  }
`;

export const CustomerActions = styled.div`
  display: flex;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.2s ease;
  
  ${CustomerItem}:hover & {
    opacity: 1;
  }
  
  svg {
    width: 18px;
    height: 18px;
    color: #999;
    cursor: pointer;
    
    &:hover {
      color: #666;
    }
  }
`;

// ============================================================================
// Charts & Metrics Components
// ============================================================================

export const ChartArea = styled.div`
  height: 160px;
  position: relative;
  margin-top: 24px;
  background: #fafafa;
  border-radius: 12px;
  padding: 20px;
  
  @media (max-width: 1200px) {
    height: 150px;
    margin-top: 20px;
    padding: 18px;
  }
  
  @media (max-width: 1024px) {
    height: 140px;
    margin-top: 18px;
    padding: 16px;
  }
  
  @media (max-width: 900px) {
    height: 130px;
    padding: 14px;
  }
  
  @media (max-width: 768px) {
    height: 140px;
    padding: 12px;
    margin-top: 16px;
  }
  
  @media (max-width: 600px) {
    height: 120px;
    padding: 10px;
  }
  
  @media (max-width: 480px) {
    height: 120px;
    padding: 8px;
  }
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 24px;
  
  @media (max-width: 1200px) {
    gap: 18px;
    margin-top: 20px;
  }
  
  @media (max-width: 1024px) {
    gap: 16px;
    margin-top: 18px;
  }
  
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
    margin-top: 16px;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 12px;
    margin-top: 16px;
  }
`;

export const InfoCard = styled.div`
  padding: 20px;
  border-radius: 12px;
  transition: all 0.2s ease;
  background: #fafafa;
  
  &:hover {
    background: #f0f0f0;
  }
  
  h4 {
    margin: 0 0 12px 0;
    font-size: 12px;
    color: #999;
    font-weight: 500;
    text-transform: none;
    letter-spacing: 0;
  }
  
  .value {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 8px;
    margin-top: 18px;
    color: #7B3F00	;
    letter-spacing: -0.02em;
  }
  
  .subtext {
    font-size: 14px;
    color: #ff9500;
    font-weight: 400;
  }
`;

// ============================================================================
// States & Deals Components
// ============================================================================

export const StatesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const StateItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 8px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  color: #7B3F00;
  position: relative;
  overflow: hidden;
  background: white;
  
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    width: ${props => props.percentage || 0}%;
    background: linear-gradient(to right, #FFE4B5, white);
    z-index: 0;
    transition: all 0.5s ease;
  }
  
  &:hover {
    transform: translateX(4px);
    
    &::before {
      background: linear-gradient(to right, #ffecd0, white);
      width: 100%;
    }
  }
  
  span {
    position: relative;
    z-index: 1;
  }
`;

export const DealsList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  
  @media (max-width: 1024px) {
    gap: 10px;
  }
  
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 9px;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`;

export const DealItem = styled.div`
  padding: 10px 12px;
  background: #fffbf0;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  transition: all 0.2s ease;
  cursor: pointer;
  color: #7B3F00;
  
  &:hover {
    background: #fff5e0;
    border-color: #ff9500;
    transform: scale(1.02);
  }
`;

export const PlusIcon = styled.span`
  font-size: 14px;
  color: #CC9900;
  border: 1.5px solid #CC9900;
  border-radius: 30%;
  padding: 1px 6px;
  flex-shrink: 0;
`;

// ============================================================================
// Chat & Avatars Components
// ============================================================================

export const AvatarWrapper = styled.div`
  background: #FFF7B3;
  border-radius: 18px;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
`;

export const SmallAvatar = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: ${props => props.color || '#ff0000ff'};
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
  transition: transform 0.2s ease;
  cursor: pointer;
  position: relative;
  background-image: ${props => props.image ? `url(${props.image})` : 'none'};
  background-size: cover;
  background-position: center;
  
  &:hover {
    transform: scale(1.1) translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.18);
  }
  
  &::after {
    content: '';
    position: absolute;
    top: -2px;
    right: -2px;
    width: 10px;
    height: 10px;
    background: #ff4444;
    border-radius: 50%;
    border: 2px solid white;
    display: ${props => props.hasUnread ? 'block' : 'none'};
  }
`;

export const CustomerChat = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 16px;
  flex-wrap: wrap;
  
  @media (max-width: 480px) {
    gap: 8px;
    justify-content: center;
  }
`;

// ============================================================================
// Mobile Navigation Components
// ============================================================================

export const Select = styled.select`
  border: 1px solid #e5e5e5;
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 13px;
  background: white;
  cursor: pointer;
  outline: none;
  
  &:focus {
    border-color: #ff9500;
  }
  
  @media (max-width: 480px) {
    font-size: 12px;
    padding: 6px 8px;
    width: 100%;
  }
`;

export const ResponsiveGrid = styled(Grid)`
  @media (max-width: 1200px) {
    grid-template-columns: 1fr !important;
  }
`;

export const Overlay = styled.div`
  display: none;
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'block' : 'none'};
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 998;
  }
`;

export const HamburgerButton = styled.button`
  display: none;
  background: white;
  border: none;
  width: 50px;
  height: 50px;
  cursor: pointer;
  border-radius: 8px;
  color: #333;
  transition: all 0.2s ease;
  position: fixed;
  top: 16px;
  right: 16px;
  z-index: 1001;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  
  &:hover {
    background: #f0f0f0;
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
  
  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export const Navbar = styled.nav`
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: white;
  border-bottom: 1px solid #e5e5e5;
  z-index: 1000;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  
  @media (max-width: 768px) {
    display: flex;
  }
`;

export const NavbarLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 18px;
  font-weight: 700;
  color: #333;
`;

export const NavbarOrangeLogo = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  background: linear-gradient(135deg, #ff9500 0%, #ffb347 100%);
  box-shadow: 0 4px 12px rgba(255, 149, 0, 0.3);
`;

export const NavbarMenuButton = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
  color: #333;
  transition: all 0.2s ease;
  padding: 8px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: #f0f0f0;
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
`;
