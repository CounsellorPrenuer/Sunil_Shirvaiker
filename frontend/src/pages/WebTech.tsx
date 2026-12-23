import { Link } from 'react-router-dom';
import styled from 'styled-components';

const PageHero = styled.section`
  padding: 5.5rem 2rem 5rem;
  background: #ffffff;
  color: #111827;
  border-bottom: 1px solid #eef2f5;
  position: relative;
`;

const HeroGrid = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const VectorFrame = styled.div`
  background: transparent;
  border-radius: 20px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: auto;
    max-height: 520px;
    object-fit: contain;
    display: block;
  }
`;

const EyebrowRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1.25rem;
`;

const EyebrowLine = styled.span`
  display: inline-block;
  width: 28px;
  height: 3px;
  background: #d97706;
  border-radius: 2px;
`;

const SectionEyebrow = styled.span`
  display: inline-block;
  font-size: 0.825rem;
  font-weight: 750;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: #64748b;
`;

const HeroTitle = styled.h1`
  font-size: 3.25rem;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.025em;
  color: #0f172a;
  margin-bottom: 1.5rem;

  @media (max-width: 768px) {
    font-size: 2.35rem;
  }
`;

const HeroDescription = styled.p`
  font-size: 1.15rem;
  line-height: 1.7;
  color: #475569;
  margin-bottom: 2rem;
`;

const AccentBar = styled.div`
  width: 44px;
  height: 3px;
  background: #d97706;
  border-radius: 2px;
  margin-top: 2rem;
`;

const ServicesSection = styled.section<{ $bg?: string }>`
  padding: 6.5rem 2rem;
  background-color: ${props => props.$bg || '#ffffff'};
  border-bottom: 1px solid #eef2f5;
`;

const ServicesGrid = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5rem;

  @media (max-width: 968px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const ServiceCard = styled.div<{ $highlight?: boolean }>`
  background: #ffffff;
  border-radius: 16px;
  padding: 2.5rem 2rem;
  border: 1px solid ${props => props.$highlight ? 'var(--color-primary)' : '#e8f0f2'};
  box-shadow: ${props => props.$highlight ? '0 10px 30px rgba(33, 85, 98, 0.12)' : '0 4px 20px rgba(0, 0, 0, 0.04)'};
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  ${props => props.$highlight && `
    &::before {
      content: 'NEW ADDITION';
      position: absolute;
      top: 15px;
      right: -30px;
      background: var(--color-gold);
      color: #ffffff;
      font-size: 0.7rem;
      font-weight: 800;
      padding: 0.25rem 2.5rem;
      transform: rotate(45deg);
      letter-spacing: 1px;
    }
  `}

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 14px 34px rgba(33, 85, 98, 0.1);
    border-color: var(--color-primary);
  }
`;

const ServiceIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1.25rem;
`;

const ServiceTitle = styled.h3`
  font-size: 1.35rem;
  font-weight: 750;
  color: var(--color-primary);
  margin-bottom: 0.85rem;
  line-height: 1.3;
`;

const ServiceDesc = styled.p`
  font-size: 0.95rem;
  line-height: 1.65;
  color: #55676e;
  margin: 0;
  flex-grow: 1;
`;

const WebTech = () => {
  const techServices = [
    {
      icon: '🛒',
      title: 'E-Commerce Solutions',
      desc: 'End-to-end e-commerce solutions built to support your online business. From secure shopping carts, catalogs, and payment gateways to inventory synchronization.',
      highlight: true
    },
    {
      icon: '🌐',
      title: 'Website Design & Development',
      desc: 'Custom, ultra-fast websites aligned with your corporate vision, designed to function efficiently and scale smoothly.'
    },
    {
      icon: '✨',
      title: 'UI/UX Design & Prototyping',
      desc: 'Clean, intuitive user interfaces that encourage exploration, reduce friction, and enhance user experience across all devices.'
    },
    {
      icon: '💻',
      title: 'Web Applications & Portals',
      desc: 'Robust digital portals and internal management systems tailored to your specific organizational workflows and data needs.'
    },
    {
      icon: '📱',
      title: 'App Design & Development',
      desc: 'Stylish, highly responsive mobile applications crafted specifically around your target audience’s daily digital habits.'
    },
    {
      icon: '⚙️',
      title: 'Maintenance & Cloud Support',
      desc: 'Ongoing security patches, updates, performance tracking, and cloud hosting infrastructure management for zero downtime.'
    },
    {
      icon: '🎓',
      title: 'LMS Platform Development',
      desc: 'Comprehensive, engaging, and easy-to-navigate learning management systems designed for academic and corporate coaching.'
    },
    {
      icon: '📝',
      title: 'Digital Content & Strategy',
      desc: 'Search-optimized copywriting, high-definition media, and brand storytelling to elevate your digital presence.'
    },
    {
      icon: '🔄',
      title: 'Digital Transformation',
      desc: 'Helping traditional enterprises automate legacy procedures and modernize customer-facing digital touchpoints.'
    }
  ];

  return (
    <div>
      {/* 1. HERO */}
      <PageHero>
        <HeroGrid>
          <div>
            <EyebrowRow>
              <EyebrowLine />
              <SectionEyebrow>DIGITAL SOLUTIONS FOR REAL BUSINESS</SectionEyebrow>
            </EyebrowRow>
            
            <HeroTitle>
              Built Around Your Business.<br />
              Designed for What's Next.
            </HeroTitle>
            
            <HeroDescription>
              Technology should make your business simpler, more efficient and more connected. We design, build and improve digital solutions — from websites and applications to internal portals and digital transformation — with a focus on usability, scalability and real business needs.
            </HeroDescription>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <Link to="/contact" className="btn btn-primary" style={{ padding: '0.85rem 1.85rem' }}>
                Start Your Tech Project →
              </Link>
              <a href="#services" className="btn btn-secondary" style={{ padding: '0.85rem 1.85rem' }}>
                Browse Services
              </a>
            </div>

            <AccentBar />
          </div>

          <VectorFrame>
            <img 
              src="/images/build_around_your_business.png" 
              alt="Digital Solutions for Real Business - Websites, Apps, Portals, Transformation" 
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/build_around_your_business.png';
              }}
            />
          </VectorFrame>
        </HeroGrid>
      </PageHero>

      {/* 2. SERVICES GRID (Includes Point 13: E-Commerce Solutions) */}
      <ServicesSection id="services" $bg="#f4f8f9">
        <div className="container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-badge">Capabilities</span>
          <h2 className="section-title">Our Web & Digital Services</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Comprehensive technology services designed for stability, high conversion, and scalability.
          </p>
        </div>

        <ServicesGrid>
          {techServices.map((service, idx) => (
            <ServiceCard key={idx} $highlight={service.highlight}>
              <ServiceIcon>{service.icon}</ServiceIcon>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDesc>{service.desc}</ServiceDesc>
            </ServiceCard>
          ))}
        </ServicesGrid>

        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <Link to="/contact" className="btn btn-primary" style={{ padding: '1.1rem 3rem', fontSize: '1.1rem' }}>
            Discuss Your Web Project With Us →
          </Link>
        </div>
      </ServicesSection>
    </div>
  );
};

export default WebTech;
