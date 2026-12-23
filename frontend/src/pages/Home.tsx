import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useSanityData } from '../utils/useSanityData';
import { urlFor } from '../utils/sanity';

// --- HERO SECTION (Point 2: Image on right, text on left) ---
const HeroSection = styled.section`
  position: relative;
  background: linear-gradient(180deg, #ffffff 0%, #f4f8f9 100%);
  padding: 4.5rem 2rem 5.5rem;
  overflow: hidden;
  border-bottom: 1px solid #e8f0f2;

  @media (max-width: 968px) {
    padding: 3.5rem 1.5rem 4rem;
  }
`;

const HeroContainer = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 3.5rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const HeroKicker = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
`;

const KickerLine = styled.span`
  width: 32px;
  height: 2px;
  background-color: var(--color-primary);
`;

const KickerText = styled.span`
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--color-primary);
`;

const HeroHeading = styled.h1`
  font-size: 3.6rem;
  font-weight: 800;
  line-height: 1.12;
  color: #010818;
  margin: 0 0 1.5rem 0;
  letter-spacing: -0.025em;

  @media (max-width: 768px) {
    font-size: 2.6rem;
  }
`;

const HeroDescription = styled.p`
  font-size: 1.25rem;
  line-height: 1.65;
  color: #4b5d63;
  margin: 0 0 2rem 0;
  max-width: 540px;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const HeroCtaGroup = styled.div`
  display: flex;
  gap: 1.25rem;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 2.5rem;
`;

const HeroPrimaryBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.95rem 2.2rem;
  background-color: #103d5a;
  color: #ffffff;
  font-size: 1.05rem;
  font-weight: 600;
  border-radius: 999px;
  text-decoration: none;
  transition: all 0.25s ease;
  box-shadow: 0 4px 14px rgba(16, 61, 90, 0.25);

  &:hover {
    background-color: #0b2d42;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(16, 61, 90, 0.35);
  }
`;

const HeroSecondaryBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 0.95rem 2.2rem;
  background-color: #ffffff;
  color: var(--color-primary);
  font-size: 1.05rem;
  font-weight: 600;
  border-radius: 999px;
  border: 1.5px solid #cbd5e1;
  text-decoration: none;
  transition: all 0.25s ease;

  &:hover {
    border-color: var(--color-primary);
    background-color: #f8fafc;
    transform: translateY(-2px);
  }
`;

const HeroBadgesRow = styled.div`
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  padding-top: 1.5rem;
  border-top: 1px solid #e2e8f0;
  margin-bottom: 1.5rem;
`;

const HeroBadgeItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
`;

const BadgeCircle = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background-color: #e8f1f4;
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
`;

const BadgeLabel = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: #334d54;
  line-height: 1.2;
`;

const HeroSlogan = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--color-muted-teal);
  text-transform: uppercase;
`;

const HeroImageWrapper = styled.div`
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 45px rgba(33, 85, 98, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.8);
  background: #ffffff;

  img {
    width: 100%;
    height: auto;
    display: block;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  &:hover img {
    transform: scale(1.02);
  }
`;

// --- CAPABILITIES SECTION (Point 3 & Point 13: 4 services with vector images) ---
const CapabilitiesSection = styled.section`
  padding: 6.5rem 2rem;
  background-color: #ffffff;
`;

const SectionHeaderCenter = styled.div`
  text-align: center;
  max-width: 800px;
  margin: 0 auto 4rem auto;
`;

const CapabilitiesHeading = styled.h2`
  font-size: 2.75rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 1rem;
  color: #111827;
  letter-spacing: -0.02em;

  @media (max-width: 768px) {
    font-size: 2.25rem;
  }
`;

const CapabilitiesSubtitle = styled.p`
  font-size: 1.15rem;
  color: var(--color-text-muted);
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
`;

const CapabilityGrid = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    max-width: 480px;
  }
`;

const CapabilityCard = styled(Link)`
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  border: 1px solid #e9edf0;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 36px rgba(33, 85, 98, 0.12);
    border-color: #cbdce0;
  }
`;

const CardImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
  background-color: #f7fafb;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    padding: 1rem;
    transition: transform 0.3s ease;
  }

  ${CapabilityCard}:hover & img {
    transform: scale(1.05);
  }
`;

const CardNumber = styled.div`
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(33, 85, 98, 0.85);
  color: #ffffff;
  padding: 0.25rem 0.65rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1px;
  z-index: 2;
`;

const CardBody = styled.div`
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 750;
  margin-bottom: 0.75rem;
  color: var(--color-primary);
  line-height: 1.3;
`;

const CardDescription = styled.p`
  font-size: 0.95rem;
  line-height: 1.6;
  color: #5a6d73;
  margin-bottom: 1.5rem;
  flex-grow: 1;
`;

const CardLink = styled.div`
  display: flex;
  align-items: center;
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--color-secondary);
  gap: 0.4rem;
  margin-top: auto;
  transition: gap 0.2s ease;

  ${CapabilityCard}:hover & {
    gap: 0.75rem;
  }
`;

// --- CLARITY / STRATEGIC ADVISORY SECTION (Point 4: Vector left, Content right) ---
const ClaritySection = styled.section`
  padding: 6.5rem 2rem;
  background-color: #f4f8f9;
  border-top: 1px solid #e8eef0;
  border-bottom: 1px solid #e8eef0;

  @media (max-width: 968px) {
    padding: 4.5rem 1.5rem;
  }
`;

const ClarityGrid = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 4.5rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const ClarityImageFrame = styled.div`
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 16px 36px rgba(33, 85, 98, 0.09);
  background: #ffffff;
  border: 1px solid #e2e8f0;
  padding: 1.25rem;

  img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 10px;
    object-fit: cover;
  }
`;

const ClarityContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const ClarityEyebrow = styled.span`
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--color-primary);
  margin-bottom: 0.75rem;
  display: block;
`;

const ClarityHeading = styled.h2`
  font-size: 2.85rem;
  font-weight: 800;
  color: #111827;
  line-height: 1.15;
  margin: 0 0 1.5rem 0;
  letter-spacing: -0.02em;

  @media (max-width: 768px) {
    font-size: 2.15rem;
  }
`;

const ClarityDescription = styled.div`
  font-size: 1.125rem;
  line-height: 1.7;
  color: #4b5563;
  margin: 0 0 2rem 0;

  p {
    margin-bottom: 1.25rem;
  }
  
  p:last-child {
    margin-bottom: 0;
  }
`;

// --- SUCCESS IN NUMBERS SECTION ---
const StatisticsSection = styled.section`
  padding: 6rem 2rem;
  background: linear-gradient(135deg, var(--color-primary) 0%, #163c46 100%);
  color: #ffffff;
  text-align: center;
`;

const StatisticsEyebrow = styled.span`
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--color-gold);
  margin-bottom: 0.75rem;
  display: block;
`;

const StatisticsHeading = styled.h2`
  font-size: 2.85rem;
  font-weight: 800;
  margin: 0 0 1rem 0;
  letter-spacing: -0.02em;
  color: #ffffff;
`;

const StatsGrid = styled.div`
  max-width: 1200px;
  margin: 3.5rem auto 0;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 2.5rem 1.5rem;
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem 1rem;
  }
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const StatNumber = styled.div`
  font-size: 3.5rem;
  font-weight: 800;
  color: var(--color-gold);
  line-height: 1;
  margin-bottom: 0.75rem;
  letter-spacing: -0.02em;
`;

const StatLabel = styled.div`
  font-size: 1.05rem;
  font-weight: 600;
  color: #e2eef1;
`;

const StatDesc = styled.div`
  font-size: 0.85rem;
  color: #9cb5bc;
  margin-top: 0.35rem;
`;

// --- PARTNERS SECTION (Point 5: Moved AFTER Success in Numbers, Logos only, larger) ---
const PartnersSection = styled.section`
  padding: 6rem 2rem;
  background-color: #ffffff;
  border-top: 1px solid #f3f4f6;

  @media (max-width: 968px) {
    padding: 4rem 1.5rem;
  }
`;

const SliderContainer = styled.div`
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 4rem;
  
  @media (max-width: 768px) {
    padding: 0 2rem;
  }
`;

const SliderTrackWrapper = styled.div`
  overflow: hidden;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  padding: 3rem 2rem;
  border: 1px solid #eef2f5;
`;

const SliderTrack = styled.div`
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  gap: 4rem;
  align-items: center;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const SliderArrow = styled.button<{ $direction: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${props => props.$direction === 'left' ? 'left: 0;' : 'right: 0;'}
  background: none;
  border: none;
  cursor: pointer;
  color: #a0aec0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  transition: color 0.2s;
  
  &:hover {
    color: #4a5568;
  }
  
  svg {
    width: 2.5rem;
    height: 2.5rem;
  }
`;

const SliderDots = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
`;

const Dot = styled.div<{ $active?: boolean }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid #a0aec0;
  background: ${props => props.$active ? '#a0aec0' : 'transparent'};
  cursor: pointer;
`;

const PartnerCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  scroll-snap-align: center;
  width: 200px;
  height: 90px;
`;

const PartnerLogo = styled.img`
  max-height: 85px;
  max-width: 190px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: grayscale(100%) opacity(0.75);
  transition: all 0.3s ease;

  &:hover {
    filter: grayscale(0%) opacity(1);
    transform: scale(1.08);
  }
`;

// --- TESTIMONIALS SECTION ---
const TestimonialSection = styled.section`
  padding: 6.5rem 2rem;
  background-color: #f7f9fa;
  border-top: 1px solid #eef2f5;
`;

const TestimonialGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 2.5rem;
`;

const TestimonialCard = styled.div`
  background: #ffffff;
  border-radius: 16px;
  padding: 2.5rem;
  border: 1px solid #eef2f5;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
  display: flex;
  flex-direction: column;
  position: relative;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(33, 85, 98, 0.08);
    border-color: #d1dde2;
  }
`;

const QuoteIcon = styled.div`
  font-size: 3rem;
  color: var(--color-gold);
  line-height: 1;
  margin-bottom: 1rem;
  font-family: Georgia, serif;
`;

const QuoteText = styled.p`
  font-size: 1.05rem;
  line-height: 1.7;
  color: #3b5056;
  margin-bottom: 2rem;
  flex-grow: 1;
  font-style: italic;
`;

const AuthorInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  border-top: 1px solid #edf2f4;
  padding-top: 1.25rem;
`;

const AuthorDetails = styled.div`
  display: flex;
  flex-direction: column;
`;

const AuthorName = styled.span`
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-primary);
`;

const AuthorRole = styled.span`
  font-size: 0.85rem;
  color: #718790;
`;

const Home = () => {
  const { homePage, partners, testimonials } = useSanityData();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  const scrollPrev = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: -320, behavior: 'smooth' });
      setActiveDot(prev => Math.max(0, prev - 1));
    }
  };

  const scrollNext = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: 320, behavior: 'smooth' });
      setActiveDot(prev => Math.min(4, prev + 1));
    }
  };

  const capabilities = [
    {
      title: "Career Mentoring",
      description: "Personalised career mentoring to help you discover opportunities, build the right skills and achieve your goals.",
      image: "/images/capability_mentoring.png",
      link: "/career-mentoring",
      cta: { label: "Explore Mentoring →" }
    },
    {
      title: "Strategic Consulting",
      description: "Applied statistical and quality management consulting in Six Sigma and Statistical Process Control (SPC).",
      image: "/images/capability_consulting.png",
      link: "/consulting",
      cta: { label: "Explore Consulting →" }
    },
    {
      title: "Web Tech & Portals",
      description: "Custom digital platforms, websites, and application portals built for performance, usability, and scale.",
      image: "/images/capability_webtech.png",
      link: "/web-tech",
      cta: { label: "Explore Web Tech →" }
    }
  ];

  const defaultCorpPartners = [
    { id: 'accenture', name: 'Accenture' },
    { id: 'aditya_birla', name: 'Aditya Birla Capital' },
    { id: 'adventz', name: 'Adventz' },
    { id: 'akdn', name: 'AKDN' },
    { id: 'alkem', name: 'Alkem' },
    { id: 'axis_bank', name: 'Axis Bank' },
    { id: 'britannia', name: 'Britannia' },
    { id: 'cumi', name: 'CUMI' },
    { id: 'daimler', name: 'Daimler' },
    { id: 'glenmark', name: 'Glenmark' },
    { id: 'hp', name: 'HP' },
    { id: 'itc', name: 'ITC Limited' },
    { id: 'jewelex', name: 'Jewelex' },
    { id: 'jll', name: 'JLL' },
    { id: 'kotak', name: 'Kotak' },
    { id: 'l_and_t', name: 'Larsen & Toubro' },
    { id: 'mahindra', name: 'Mahindra Rise' },
    { id: 'optum', name: 'Optum' },
    { id: 'titan', name: 'Titan Company' },
    { id: 'upl', name: 'UPL' }
  ];

  const defaultTestimonials = [
    {
      author: 'Rhea Mirchandani',
      role: 'Vice President - Data Strategy Lead',
      organization: 'JPMorganChase',
      quote: 'Shirvaiker Sir has been instrumental in guiding me and helping me make the right decisions at every stage of my career. Right from choosing the BSc Applied Statistics and Analytics program at NMIMS, even before the whole AI boom...'
    },
    {
      author: 'Kavish Jain',
      role: 'B.Sc. Applied Statistics & Analytics',
      organization: 'NMIMS',
      quote: 'Shirvaiker Sir has been an excellent mentor and teacher throughout my academic journey. His teaching is clear, well-structured, and focused on building a strong understanding of concepts.'
    },
    {
      author: 'Pratiksha Almelkar',
      role: 'Class 11 Student',
      quote: 'Sunil Sir is a very friendly guide and motivating career counsellor. His guidance helped me understand my goals clearly and choose the right career path with confidence.'
    },
    {
      author: 'Gouri Shelake',
      role: 'Working Professional',
      quote: 'Thank you so much sir for such a wonderful session. It helped me a lot to know about myself and changed my perspective in a positive direction.'
    }
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <HeroSection>
        <HeroContainer>
          <HeroContent>
            <HeroKicker>
              <KickerLine />
              <KickerText>CAREER MENTORING FOR A BRIGHTER TOMORROW</KickerText>
            </HeroKicker>

            <HeroHeading>
              Guidance Today.<br />
              A Brighter Tomorrow.
            </HeroHeading>

            <HeroDescription>
              Personalised career mentoring to help you discover opportunities, build the right skills and achieve your goals.
            </HeroDescription>

            <HeroCtaGroup>
              <HeroPrimaryBtn to="/contact">
                Get in Touch <span>→</span>
              </HeroPrimaryBtn>
              <HeroSecondaryBtn to="/about">
                Learn More
              </HeroSecondaryBtn>
            </HeroCtaGroup>

            <HeroBadgesRow>
              <HeroBadgeItem>
                <BadgeCircle>🎓</BadgeCircle>
                <BadgeLabel>Students &<br />Parents</BadgeLabel>
              </HeroBadgeItem>
              <HeroBadgeItem>
                <BadgeCircle>💼</BadgeCircle>
                <BadgeLabel>Working<br />Professionals</BadgeLabel>
              </HeroBadgeItem>
              <HeroBadgeItem>
                <BadgeCircle>📈</BadgeCircle>
                <BadgeLabel>Career<br />Growth</BadgeLabel>
              </HeroBadgeItem>
            </HeroBadgesRow>

            <HeroSlogan>
              <KickerLine />
              <span>PEOPLE | POSSIBILITIES | PROGRESS</span>
            </HeroSlogan>
          </HeroContent>

          <HeroImageWrapper>
            <img 
              src="/images/hero_right_photo.png" 
              alt="Sunil Shirvaiker Mentoring Session"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/hero_right_photo.png';
              }}
            />
          </HeroImageWrapper>
        </HeroContainer>
      </HeroSection>

      {/* 2. CAPABILITIES SECTION (Point 3 & Point 13) */}
      <CapabilitiesSection>
        <SectionHeaderCenter>
          <CapabilitiesHeading>Our Core Capabilities</CapabilitiesHeading>
          <CapabilitiesSubtitle>
            From personalised academic and career roadmaps to enterprise analytics, web engineering, and e-commerce solutions.
          </CapabilitiesSubtitle>
        </SectionHeaderCenter>

        <CapabilityGrid>
          {capabilities.map((cap, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return (
              <CapabilityCard key={idx} to={cap.link}>
                <CardImageContainer>
                  <CardNumber>{num}</CardNumber>
                  <img 
                    src={cap.image} 
                    alt={cap.title}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = cap.image.replace('/Sunil_Shirvaiker', '');
                    }}
                  />
                </CardImageContainer>
                <CardBody>
                  <CardTitle>{cap.title}</CardTitle>
                  <CardDescription>{cap.description}</CardDescription>
                  <CardLink>{cap.cta.label}</CardLink>
                </CardBody>
              </CapabilityCard>
            );
          })}
        </CapabilityGrid>
      </CapabilitiesSection>

      {/* 3. STRATEGIC CONSULTING HIGHLIGHT (Clutter to Clarity) */}
      <ClaritySection>
        <ClarityGrid>
          <ClarityImageFrame>
            <img 
              src="/images/career_mentoring_vector.png" 
              alt="From Clutter to Clarity - Guidance, Insights, Success"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/career_mentoring_vector.png';
              }}
            />
          </ClarityImageFrame>

          <ClarityContentWrapper>
            <ClarityEyebrow>{homePage?.clutterToClarity?.eyebrow || "Strategic Advisory & Mentoring"}</ClarityEyebrow>
            <ClarityHeading>{homePage?.clutterToClarity?.heading || "Clutter to Clarity"}</ClarityHeading>
            <ClarityDescription>
              {homePage?.clutterToClarity?.content ? (
                <p>{homePage.clutterToClarity.content}</p>
              ) : (
                <>
                  <p>Shirvaiker Consulting & Services is a mentoring and advisory practice founded by Prof. Sunil S. Shirvaiker, blending nearly four decades of corporate leadership and higher-education experience.</p>
                  <p>We help individuals and organisations move from "Clutter to Clarity" through evidence-based, precision-led guidance. Our work spans career counselling, statistics and quality (Six Sigma / SPC) consulting, combining scientific psychometric tools with real-world industry insight.</p>
                  <p>Whether guiding a student's stream choice or sharpening an organisation's analytical rigour, our approach is calculated, personalised and outcome-focused. Strategy-led growth is at the heart of everything we do.</p>
                </>
              )}
            </ClarityDescription>

            <div>
              <Link to="/career-mentoring" className="btn btn-primary" style={{ marginRight: '1rem' }}>
                Explore Career Mentoring →
              </Link>
              <Link to="/consulting" className="btn btn-secondary">
                Learn About Consulting →
              </Link>
            </div>
          </ClarityContentWrapper>
        </ClarityGrid>
      </ClaritySection>

      {/* 4. SUCCESS IN NUMBERS SECTION */}
      {homePage?.statisticsSection?.isVisible !== false && (
        <StatisticsSection>
          <StatisticsEyebrow>{homePage?.statisticsSection?.eyebrow || "Proven Track Record"}</StatisticsEyebrow>
          <StatisticsHeading>{homePage?.statisticsSection?.heading || "Success in Numbers"}</StatisticsHeading>
          <p style={{ color: '#b9d2d8', maxWidth: '700px', margin: '0 auto', fontSize: '1.15rem' }}>
            {homePage?.statisticsSection?.description || "Decades of impactful corporate leadership, higher-education excellence, and successful student outcomes."}
          </p>

          <StatsGrid>
            {homePage?.statisticsSection?.statistics ? (
              homePage.statisticsSection.statistics.map((stat: any, idx: number) => (
                <StatItem key={idx}>
                  <StatNumber>{stat.value}</StatNumber>
                  <StatLabel>{stat.label}</StatLabel>
                  {stat.description && <StatDesc>{stat.description}</StatDesc>}
                </StatItem>
              ))
            ) : (
              <>
                <StatItem>
                  <StatNumber>39+</StatNumber>
                  <StatLabel>Years of Experience</StatLabel>
                  <StatDesc>Professional Experience</StatDesc>
                </StatItem>
                <StatItem>
                  <StatNumber>150+</StatNumber>
                  <StatLabel>Professionals & Students</StatLabel>
                  <StatDesc>Mentored for Excellence</StatDesc>
                </StatItem>
                <StatItem>
                  <StatNumber>70+</StatNumber>
                  <StatLabel>Consulting Engagements</StatLabel>
                  <StatDesc>Market Research & Quality</StatDesc>
                </StatItem>
                <StatItem>
                  <StatNumber>12+</StatNumber>
                  <StatLabel>Industries & Sectors</StatLabel>
                  <StatDesc>Cross-Domain Expertise</StatDesc>
                </StatItem>
                <StatItem>
                  <StatNumber>10+</StatNumber>
                  <StatLabel>Digital Projects</StatLabel>
                  <StatDesc>Web & Application Solutions</StatDesc>
                </StatItem>
              </>
            )}
          </StatsGrid>
        </StatisticsSection>
      )}

      {/* 5. MEET OUR PARTNERS (Point 5: Directly after Success in Numbers) */}
      {homePage?.partnersSection?.isVisible !== false && (
        <PartnersSection>
          <SectionHeaderCenter>
            <ClarityHeading>{homePage?.partnersSection?.heading || "Meet Our Partners"}</ClarityHeading>
          </SectionHeaderCenter>
          
          <SliderContainer>
            <SliderArrow $direction="left" onClick={scrollPrev} aria-label="Previous partner">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </SliderArrow>
            
            <SliderTrackWrapper>
              <SliderTrack ref={trackRef}>
                {homePage?.partnersSection?.partners ? (
                  homePage.partnersSection.partners
                    .filter((p: any) => p.isVisible !== false)
                    .map((p: any, idx: number) => (
                      <PartnerCard key={idx}>
                        <PartnerLogo 
                          src={urlFor(p.logo).url()} 
                          alt={p.name || p.altText || "Partner"} 
                        />
                      </PartnerCard>
                    ))
                ) : partners && partners.length > 0 ? (
                  partners.map((p: any, idx: number) => (
                    <PartnerCard key={idx}>
                      <PartnerLogo 
                        src={urlFor(p.logo).url()} 
                        alt={p.name || "Partner"} 
                      />
                    </PartnerCard>
                  ))
                ) : (
                  <>
                    <PartnerCard>
                      <PartnerLogo 
                        src="/partners/nmims.png" 
                        alt="NMIMS" 
                        onError={(e) => { (e.target as HTMLImageElement).src = '/partners/nmims.png'; }}
                      />
                    </PartnerCard>
                    <PartnerCard>
                      <PartnerLogo 
                        src="/partners/mentoria.png" 
                        alt="Mentoria" 
                        onError={(e) => { (e.target as HTMLImageElement).src = '/partners/mentoria.png'; }}
                      />
                    </PartnerCard>
                    <PartnerCard>
                      <PartnerLogo 
                        src="/partners/mumbai_university.png" 
                        alt="Mumbai University" 
                        onError={(e) => { (e.target as HTMLImageElement).src = '/partners/mumbai_university.png'; }}
                      />
                    </PartnerCard>
                    {defaultCorpPartners.map((corp, idx) => (
                      <PartnerCard key={`corp-${idx}`}>
                        <PartnerLogo 
                          src={`/partners/corp/${corp.id}.png`} 
                          alt={corp.name}
                          title={corp.name}
                          onError={(e) => { (e.target as HTMLImageElement).src = `/partners/corp/${corp.id}.png`; }}
                        />
                      </PartnerCard>
                    ))}
                  </>
                )}
              </SliderTrack>
            </SliderTrackWrapper>

            <SliderArrow $direction="right" onClick={scrollNext} aria-label="Next partner">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </SliderArrow>
            
            <SliderDots>
              <Dot $active={activeDot === 0} onClick={() => setActiveDot(0)} />
              <Dot $active={activeDot === 1} onClick={() => setActiveDot(1)} />
              <Dot $active={activeDot === 2} onClick={() => setActiveDot(2)} />
              <Dot $active={activeDot === 3} onClick={() => setActiveDot(3)} />
              <Dot $active={activeDot === 4} onClick={() => setActiveDot(4)} />
            </SliderDots>
          </SliderContainer>
        </PartnersSection>
      )}

      {/* 6. TESTIMONIALS SECTION */}
      {homePage?.testimonialsSection?.isVisible !== false && (
        <TestimonialSection>
          <SectionHeaderCenter>
            <ClarityEyebrow>{homePage?.testimonialsSection?.eyebrow || "Testimonials"}</ClarityEyebrow>
            <ClarityHeading>{homePage?.testimonialsSection?.heading || "Social Proof"}</ClarityHeading>
            {homePage?.testimonialsSection?.description && (
              <p style={{ color: '#55676e', fontSize: '1.1rem' }}>{homePage.testimonialsSection.description}</p>
            )}
          </SectionHeaderCenter>

          <TestimonialGrid>
            {homePage?.testimonialsSection?.testimonialsList ? (
              homePage.testimonialsSection.testimonialsList
                .filter((t: any) => t.isVisible !== false)
                .map((t: any, idx: number) => (
                  <TestimonialCard key={idx}>
                    <QuoteIcon>“</QuoteIcon>
                    <QuoteText>"{t.quote}"</QuoteText>
                    <AuthorInfo>
                      <AuthorDetails>
                        <AuthorName>{t.author}</AuthorName>
                        <AuthorRole>{t.role}{t.organization ? `, ${t.organization}` : ''}</AuthorRole>
                      </AuthorDetails>
                    </AuthorInfo>
                  </TestimonialCard>
                ))
            ) : testimonials && testimonials.length > 0 ? (
              testimonials.slice(0, 4).map((t: any, idx: number) => (
                <TestimonialCard key={idx}>
                  <QuoteIcon>“</QuoteIcon>
                  <QuoteText>"{t.quote}"</QuoteText>
                  <AuthorInfo>
                    <AuthorDetails>
                      <AuthorName>{t.author}</AuthorName>
                      <AuthorRole>{t.role}{t.tags && t.tags.length > 0 ? `, ${t.tags[0]}` : ''}</AuthorRole>
                    </AuthorDetails>
                  </AuthorInfo>
                </TestimonialCard>
              ))
            ) : (
              defaultTestimonials.map((t, idx) => (
                <TestimonialCard key={idx}>
                  <QuoteIcon>“</QuoteIcon>
                  <QuoteText>"{t.quote}"</QuoteText>
                  <AuthorInfo>
                    <AuthorDetails>
                      <AuthorName>{t.author}</AuthorName>
                      <AuthorRole>{t.role}{t.organization ? `, ${t.organization}` : ''}</AuthorRole>
                    </AuthorDetails>
                  </AuthorInfo>
                </TestimonialCard>
              ))
            )}
          </TestimonialGrid>
        </TestimonialSection>
      )}
    </div>
  );
};

export default Home;
