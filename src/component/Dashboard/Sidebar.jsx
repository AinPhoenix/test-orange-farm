// ============================================================================
// Sidebar Component
// ============================================================================

import React from 'react';
import {
  LayoutDashboard,
  Users,
  FileText,
  Globe,
  MessageCircle,
  Package,
  Download,
  Settings,
  LogOut,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import {
  Sidebar as StyledSidebar,
  ToggleButton,
  LogoContainer,
  Logo,
  OrangeLogo,
  SearchBox,
  SearchIcon,
  SearchInput,
  NavMenu,
  NavItem,
  NavItemWithDropdown,
  DropdownContent,
  DropdownItem,
  ChevronIcon,
  UserSection,
  UserProfile,
  Avatar,
  UserInfo,
  Badge
} from './styles';

export const Sidebar = ({
  isMinimized,
  isMobileOpen,
  selectedNav,
  setSelectedNav,
  isCustomersDropdownOpen,
  setIsCustomersDropdownOpen,
  setIsMinimized,
  setIsMobileOpen
}) => {
  return (
    <StyledSidebar isMinimized={isMinimized} isMobileOpen={isMobileOpen}>
      <ToggleButton onClick={() => setIsMinimized(!isMinimized)}>
        {isMinimized ? <ArrowRight /> : <ArrowLeft />}
      </ToggleButton>

      <LogoContainer>
        <Logo>
          <OrangeLogo>🍊</OrangeLogo>
          {!isMinimized && 'OrangeFarm'}
        </Logo>
      </LogoContainer>

      <SearchBox isMinimized={isMinimized}>
        <SearchIcon />
        <SearchInput placeholder="Search" />
      </SearchBox>

      <NavMenu>
        <NavItem
          isMinimized={isMinimized}
          active={selectedNav === 'Dashboard'}
          onClick={() => {
            setSelectedNav('Dashboard');
            setIsMobileOpen(false);
          }}
        >
          <LayoutDashboard /> <span>Dashboard</span>
        </NavItem>

        {!isMinimized ? (
          <div>
            <NavItemWithDropdown
              active={selectedNav === 'Customers'}
              onClick={() => {
                setSelectedNav('Customers');
                setIsCustomersDropdownOpen(!isCustomersDropdownOpen);
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Users /> <span>Customers</span>
              </div>
              <ChevronIcon isOpen={isCustomersDropdownOpen} />
            </NavItemWithDropdown>
            <DropdownContent isOpen={isCustomersDropdownOpen}>
              <DropdownItem onClick={(e) => e.stopPropagation()}>
                Al customers
              </DropdownItem>
              <DropdownItem onClick={(e) => e.stopPropagation()}>
                Active customers
              </DropdownItem>
              <DropdownItem onClick={(e) => e.stopPropagation()}>
                Non-Active customers
              </DropdownItem>
            </DropdownContent>
          </div>
        ) : (
          <NavItem
            isMinimized={isMinimized}
            active={selectedNav === 'Customers'}
            onClick={() => setSelectedNav('Customers')}
          >
            <Users /> <span>Customers</span>
          </NavItem>
        )}

        <NavItem
          isMinimized={isMinimized}
          active={selectedNav === 'Reports'}
          onClick={() => setSelectedNav('Reports')}
        >
          <FileText /> <span>All reports</span>
        </NavItem>

        <NavItem
          isMinimized={isMinimized}
          active={selectedNav === 'Geography'}
          onClick={() => setSelectedNav('Geography')}
        >
          <Globe /> <span>Geography</span>
        </NavItem>

        <NavItem
          isMinimized={isMinimized}
          active={selectedNav === 'Conversations'}
          onClick={() => setSelectedNav('Conversations')}
        >
          <MessageCircle /> <span>Conversations</span>
        </NavItem>

        <NavItem
          isMinimized={isMinimized}
          active={selectedNav === 'Deals'}
          onClick={() => setSelectedNav('Deals')}
        >
          <Package /> <span>Deals</span>
        </NavItem>

        <NavItem
          isMinimized={isMinimized}
          active={selectedNav === 'Export'}
          onClick={() => setSelectedNav('Export')}
        >
          <Download /> <span>Export</span>
        </NavItem>
      </NavMenu>

      <UserSection>
        <UserProfile isMinimized={isMinimized}>
          <Avatar image="https://randomuser.me/api/portraits/thumb/women/53.jpg" />
          <UserInfo>
            <h4>Gustavo Xavier</h4>
            <Badge>Admin</Badge>
          </UserInfo>
        </UserProfile>
        <NavItem isMinimized={isMinimized}>
          <Settings /> <span>Settings</span>
        </NavItem>
        <NavItem isMinimized={isMinimized}>
          <LogOut /> <span>Log out</span>
        </NavItem>
      </UserSection>
    </StyledSidebar>
  );
};
