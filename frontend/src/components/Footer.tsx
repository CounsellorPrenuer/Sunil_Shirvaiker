import { Link } from 'react-router-dom';
import styled from 'styled-components';

const FooterWrapper = styled.footer`
  background-color: #162c33;
  color: #e2e8f0;
  padding: 5rem 0 2rem;
  border-top: 4px solid var(--color-primary);
  position: relative;
`;

const FooterContainer = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 2rem;

  @media (max-width: 768px) {
    padding: 0 1.5rem;
  }
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1.2fr;
  gap: 3.5rem;
  margin-bottom: 4rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
`;

const BrandTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.5rem;
  letter-spacing: -0.02em;
`;

const BrandSubtitle = styled.p`
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-gold);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 1.25rem;
`;

const Description = styled.p`
  font-size: 0.95rem;
  line-height: 1.7;
  color: #a0aec0;
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h4`
  font-size: 1.05rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1.5rem;
  position: relative;
  letter-spacing: -0.01em;

  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 28px;
    height: 3px;
    background-color: var(--color-gold);
    border-radius: 2px;
  }
`;

const FooterNav = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const FooterNavLink = styled(Link)`
  font-size: 0.95rem;
  color: #cbd5e1;
  transition: all 0.2s ease;
  display: inline-block;

  &:hover {
    color: var(--color-gold);
    transform: translateX(4px);
  }
`;

const ContactList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  font-size: 0.925rem;
  color: #cbd5e1;
`;

const ContactItem = styled.div`
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  line-height: 1.5;

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    margin-top: 3px;
    color: var(--color-gold);
  }

  a {
    color: #e2e8f0;
    transition: color 0.2s ease;

    &:hover {
      color: var(--color-gold);
    }
  }
`;

const PartnerCredit = styled.div`
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  span {
    font-size: 0.8rem;
    color: #94a3b8;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  strong {
    color: #ffffff;
    font-size: 0.95rem;
  }
`;

const BottomBar = styled.div`
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.875rem;
  color: #94a3b8;

  @media (max-width: 640px) {
    flex-direction: column;
    text-align: center;
  }
`;

const BottomLinks = styled.div`
  display: flex;
  gap: 1.5rem;

  a {
    color: #94a3b8;
    transition: color 0.2s;

    &:hover {
      color: #ffffff;
    }
  }
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <FooterContainer>
        <FooterGrid>
          {/* Col 1: Brand */}
          <Column>
            <BrandTitle>Shirvaiker Consulting & Services</BrandTitle>
            <BrandSubtitle>Career Mentoring • Consulting • Technology</BrandSubtitle>
            <Description>
              Combining decades of academic leadership, statistical rigour, and digital craftsmanship. We guide students, professionals, and enterprises from clutter to clarity.
            </Description>
            <PartnerCredit>
              <span>Career Mentoring Partner</span>
              <strong>MENTORIA — Clutter to Clarity</strong>
            </PartnerCredit>
          </Column>

          {/* Col 2: Navigation */}
          <Column>
            <SectionTitle>Quick Links</SectionTitle>
            <FooterNav>
              <li><FooterNavLink to="/">Home</FooterNavLink></li>
              <li><FooterNavLink to="/about">About Us</FooterNavLink></li>
              <li><FooterNavLink to="/career-mentoring">Career Mentoring</FooterNavLink></li>
              <li><FooterNavLink to="/consulting">Consulting</FooterNavLink></li>
              <li><FooterNavLink to="/web-tech">Web Tech & Solutions</FooterNavLink></li>
              <li><FooterNavLink to="/contact">Contact Us</FooterNavLink></li>
            </FooterNav>
          </Column>

          {/* Col 3: Services */}
          <Column>
            <SectionTitle>Capabilities</SectionTitle>
            <FooterNav>
              <li><FooterNavLink to="/career-mentoring">Career Counselling</FooterNavLink></li>
              <li><FooterNavLink to="/career-mentoring">Stream & Admission Guidance</FooterNavLink></li>
              <li><FooterNavLink to="/consulting">Statistical Consulting</FooterNavLink></li>
              <li><FooterNavLink to="/consulting">Six Sigma & SPC Quality</FooterNavLink></li>
              <li><FooterNavLink to="/web-tech">Web Applications & Design</FooterNavLink></li>
              <li><FooterNavLink to="/web-tech">E-Commerce Solutions</FooterNavLink></li>
            </FooterNav>
          </Column>

          {/* Col 4: Contact */}
          <Column>
            <SectionTitle>Get in Touch</SectionTitle>
            <ContactList>
              <ContactItem>
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Mumbai, Maharashtra, India</span>
              </ContactItem>
              <ContactItem>
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div>
                    <span style={{ fontSize: '0.78rem', color: '#94a3b8', display: 'block' }}>Career Mentoring:</span>
                    <a href="tel:+917021024718">+91 70210 24718</a>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.78rem', color: '#94a3b8', display: 'block' }}>Consulting:</span>
                    <a href="tel:+919820411709">+91 98204 11709</a>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.78rem', color: '#94a3b8', display: 'block' }}>Web Tech:</span>
                    <a href="tel:+919769941830">+91 97699 41830</a>
                  </div>
                </div>
              </ContactItem>
              <ContactItem>
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <a href="mailto:sunil@shirvaikerconsulting.com">sunil@shirvaikerconsulting.com</a>
                </div>
              </ContactItem>
            </ContactList>
          </Column>
        </FooterGrid>

        <BottomBar>
          <div>
            &copy; {new Date().getFullYear()} Shirvaiker Consulting & Services. All rights reserved.
          </div>
          <BottomLinks>
            <Link to="/about">About</Link>
            <Link to="/consulting">Services</Link>
            <Link to="/contact">Contact</Link>
          </BottomLinks>
        </BottomBar>
      </FooterContainer>
    </FooterWrapper>
  );
};

export default Footer;
