import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useSanityData } from '../utils/useSanityData';

const IllustrationWrapper = styled.div`
  max-width: 1100px;
  margin: 0 auto 3rem;
  background: #ffffff;
  border-radius: 18px;
  padding: 1.5rem;
  border: 1px solid #e1ebed;
  box-shadow: 0 10px 30px rgba(33, 85, 98, 0.08);

  img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 10px;
  }
`;

const CtaBanner = styled.div`
  max-width: 1160px;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid #e2edf0;
  box-shadow: 0 16px 45px rgba(33, 85, 98, 0.08);
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const CtaLeftContent = styled.div`
  padding: 3.5rem 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 640px) {
    padding: 2.25rem 1.5rem;
  }
`;

const CtaEyebrowWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1.25rem;
`;

const CtaEyebrowLine = styled.span`
  display: inline-block;
  width: 24px;
  height: 3px;
  background: #d97706;
  border-radius: 2px;
`;

const CtaEyebrowText = styled.span`
  font-size: 0.8rem;
  font-weight: 750;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #64748b;
`;

const CtaTitle = styled.h2`
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 2.35rem;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.2;
  margin: 0 0 1.25rem 0;
  letter-spacing: -0.02em;

  @media (max-width: 768px) {
    font-size: 1.95rem;
  }
`;

const CtaDescription = styled.p`
  font-size: 1.05rem;
  line-height: 1.65;
  color: #475569;
  margin: 0 0 2rem 0;
`;

const CtaButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: #00a86b;
  color: #ffffff;
  font-weight: 700;
  font-size: 1.05rem;
  padding: 0.95rem 1.85rem;
  border-radius: 10px;
  text-decoration: none;
  width: fit-content;
  box-shadow: 0 6px 18px rgba(0, 168, 107, 0.28);
  transition: all 0.25s ease;

  &:hover {
    background: #008f5b;
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(0, 168, 107, 0.35);
    color: #ffffff;
  }
`;

const CtaValuesRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-top: 2.5rem;
  padding-top: 1.75rem;
  border-top: 1px solid #edf2f7;

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const CtaValueItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.45rem;

  .icon-circle {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: #eef8f5;
    color: #00a86b;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.15rem;
  }

  span {
    font-size: 0.825rem;
    font-weight: 600;
    color: #475569;
    line-height: 1.3;
  }
`;

const CtaRightImage = styled.div`
  width: 100%;
  height: 100%;
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fbfdfe;
  padding: 1.5rem;

  img {
    width: 100%;
    height: auto;
    max-height: 450px;
    object-fit: contain;
    display: block;
  }
`;

const Consulting = () => {
  const { services: allServices, loading } = useSanityData();
  
  if (loading) return <div style={{padding: '5rem', textAlign: 'center'}}>Loading...</div>;

  // Filter services for Consulting
  const consultingServices = allServices.filter((s: any) => 
    s.title.includes('Consulting')
  );

  // Deduplicate in case of duplicate runs
  const uniqueConsultingServices = Array.from(new Map(consultingServices.map((item: any) => [item.title, item])).values());

  return (
    <div>
      {/* Section 1: Different challenges. One approach. (Point 10: with 4 illustrations vector) */}
      <section className="page-section" style={{ backgroundColor: '#fff', padding: '5rem 0' }}>
        <div className="container">
          <h1 className="section-title" style={{ textAlign: 'center', marginBottom: '1rem' }}>
            Different challenges. One approach.
          </h1>
          <p style={{ textAlign: 'center', color: '#55676e', fontSize: '1.15rem', maxWidth: '750px', margin: '0 auto 3rem' }}>
            A rigorous 4-step framework turning complex data and operational hurdles into measurable outcomes.
          </p>

          <IllustrationWrapper>
            <img 
              src="/images/our_approach_4steps.png" 
              alt="Different Challenges. One Approach: Understand, Analyse, Advise, Execute" 
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/our_approach_4steps.png';
              }}
            />
          </IllustrationWrapper>
        </div>
      </section>

      {/* Section 2: Data -> Insight -> Decision -> Action (Point 11: with suggested visual timeline) */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-surface)', padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '1100px', textAlign: 'center' }}>
          <IllustrationWrapper style={{ border: 'none', background: 'transparent', boxShadow: 'none', padding: 0 }}>
            <img 
              src="/images/data_to_action_timeline.png" 
              alt="Data -> Insight -> Decision -> Action"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/data_to_action_timeline.png';
              }}
            />
          </IllustrationWrapper>
        </div>
      </section>

      {/* Section 3: Contact Us CTA Banner (Redesigned with vector layout & clickable button) */}
      <section className="page-section" style={{ backgroundColor: '#fff', padding: '5rem 0' }}>
        <div className="container">
          <CtaBanner>
            <CtaLeftContent>
              <CtaEyebrowWrapper>
                <CtaEyebrowLine />
                <CtaEyebrowText>Let's Find a Way Forward</CtaEyebrowText>
              </CtaEyebrowWrapper>

              <CtaTitle>
                Have a business challenge you're trying to solve?
              </CtaTitle>

              <CtaDescription>
                Tell us what you're working through, and we'll explore whether our experience and expertise can help.
              </CtaDescription>

              <div>
                <CtaButton to="/contact">
                  Send us Your Requirement <span>→</span>
                </CtaButton>
              </div>

              <CtaValuesRow>
                <CtaValueItem>
                  <div className="icon-circle">💬</div>
                  <span>Share<br />your challenge</span>
                </CtaValueItem>
                <CtaValueItem>
                  <div className="icon-circle">👥</div>
                  <span>We'll explore<br />possible solutions</span>
                </CtaValueItem>
                <CtaValueItem>
                  <div className="icon-circle">💡</div>
                  <span>Move forward<br />with clarity</span>
                </CtaValueItem>
              </CtaValuesRow>
            </CtaLeftContent>

            <CtaRightImage>
              <img 
                src="/images/consulting_business_challenge.png" 
                alt="Consulting Strategy & Business Solutions"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/consulting_business_challenge.png';
                }}
              />
            </CtaRightImage>
          </CtaBanner>
        </div>
      </section>

      {/* Section 4: Our Consulting Services */}
      <section className="page-section" style={{ backgroundColor: 'var(--color-surface)', padding: '5rem 0' }}>
        <div className="container">
          <h1 className="section-title">Our Consulting Services</h1>
          <div className="grid-2">
            {uniqueConsultingServices.map((service: any, idx: number) => (
              <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <h2 className="card-title" style={{fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-primary)'}}>{service.title}</h2>
                <p style={{marginBottom: '1.5rem', color: '#55676e', lineHeight: 1.6, flexGrow: 1}}>{service.description}</p>
                <div style={{marginBottom: '0.5rem', fontSize: '0.95rem'}}><strong style={{color: 'var(--color-primary)'}}>Who it's for:</strong> {service.whoItsFor}</div>
                <div style={{marginBottom: '1.5rem', fontSize: '0.95rem'}}><strong style={{color: 'var(--color-primary)'}}>Mode:</strong> {service.mode}</div>
                <div>
                  <Link to="/contact" className="btn btn-secondary" style={{display: 'inline-block'}}>Contact Us</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Consulting;
