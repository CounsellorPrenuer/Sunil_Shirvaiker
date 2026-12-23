import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';

const HeaderWrapper = styled.header<{ $scrolled: boolean }>`
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: ${props => props.$scrolled ? 'rgba(255, 255, 255, 0.98)' : '#ffffff'};
  border-bottom: 1px solid ${props => props.$scrolled ? '#e2e8f0' : '#f1f5f9'};
  backdrop-filter: blur(8px);
  transition: all 0.3s ease;
  box-shadow: ${props => props.$scrolled ? '0 4px 20px rgba(33, 85, 98, 0.06)' : 'none'};
`;

const NavContainer = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  padding: 0.9rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
    padding: 0.75rem 1.25rem;
  }
`;

const BrandSection = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  text-decoration: none;
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const BrandTextWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const BrandTitle = styled.span`
  font-size: 1.35rem;
  font-weight: 800;
  line-height: 1.1;
  color: var(--color-primary);
  letter-spacing: -0.02em;
  font-family: 'Plus Jakarta Sans', sans-serif;
`;

const BrandTagline = styled.span`
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.6px;
  color: var(--color-text-muted);
  text-transform: uppercase;
  margin-top: 2px;

  @media (max-width: 640px) {
    display: none;
  }
`;

const NavGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 2.25rem;

  @media (max-width: 968px) {
    display: none;
  }
`;

const NavLink = styled(Link)<{ $active?: boolean }>`
  font-size: 0.95rem;
  font-weight: ${props => props.$active ? '700' : '500'};
  color: ${props => props.$active ? 'var(--color-secondary)' : '#334155'};
  position: relative;
  transition: color 0.2s ease;
  padding: 0.5rem 0;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: ${props => props.$active ? '100%' : '0'};
    height: 2px;
    background-color: var(--color-secondary);
    transition: width 0.2s ease;
    border-radius: 2px;
  }

  &:hover {
    color: var(--color-secondary);
    &::after {
      width: 100%;
    }
  }
`;

const ContactButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 1.45rem;
  background-color: var(--color-secondary);
  color: #ffffff !important;
  font-size: 0.925rem;
  font-weight: 600;
  border-radius: 999px;
  transition: all 0.25s ease;
  box-shadow: 0 4px 12px rgba(94, 35, 157, 0.2);

  &:hover {
    background-color: var(--color-secondary-light);
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(94, 35, 157, 0.3);
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: var(--color-primary);
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;

  @media (max-width: 968px) {
    display: block;
  }
`;

const MobileDrawer = styled.div<{ $open: boolean }>`
  display: none;
  
  @media (max-width: 968px) {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #ffffff;
    border-bottom: 2px solid var(--color-primary);
    padding: 1.5rem;
    gap: 1rem;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    transform: ${props => props.$open ? 'translateY(0)' : 'translateY(-20px)'};
    opacity: ${props => props.$open ? '1' : '0'};
    pointer-events: ${props => props.$open ? 'auto' : 'none'};
    transition: all 0.25s ease-in-out;
  }
`;

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'About Us', path: '/about' },
    { title: 'Career Mentoring', path: '/career-mentoring' },
    { title: 'Consulting', path: '/consulting' },
    { title: 'Web Tech', path: '/web-tech' }
  ];

  return (
    <HeaderWrapper $scrolled={scrolled}>
      <NavContainer>
        <BrandSection to="/">
          <LogoContainer>
            <img 
              src="/logo.jpg" 
              alt="Shirvaiker Consulting & Services" 
              style={{ height: '44px', width: 'auto', borderRadius: '4px' }} 
              onError={(e) => {
                // fallback to repo base path if on github.io subpath
                (e.target as HTMLImageElement).src = '/Sunil_Shirvaiker/logo.jpg';
              }}
            />
            <BrandTextWrapper>
              <BrandTitle>Shirvaiker Consulting & Services</BrandTitle>
              <BrandTagline>Mentoring • Consulting • Technology</BrandTagline>
            </BrandTextWrapper>
          </LogoContainer>
        </BrandSection>

        <NavGroup>
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              $active={location.pathname === item.path}
            >
              {item.title}
            </NavLink>
          ))}
          <ContactButton to="/contact">Contact Us</ContactButton>
        </NavGroup>

        <MobileMenuButton 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </MobileMenuButton>
      </NavContainer>

      <MobileDrawer $open={mobileMenuOpen}>
        {navLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            $active={location.pathname === item.path}
            style={{ padding: '0.75rem 0', fontSize: '1.05rem' }}
          >
            {item.title}
          </NavLink>
        ))}
        <ContactButton to="/contact" style={{ textAlign: 'center', marginTop: '0.5rem' }}>
          Contact Us
        </ContactButton>
      </MobileDrawer>
    </HeaderWrapper>
  );
};

export default Navbar;
