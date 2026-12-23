import { urlFor } from '../utils/sanity';
import { useSanityData } from '../utils/useSanityData';
import styled from 'styled-components';

const IntroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
`;

const VectorFrame = styled.div`
  background: #ffffff;
  border-radius: 16px;
  padding: 1.25rem;
  box-shadow: 0 12px 30px rgba(33, 85, 98, 0.08);
  border: 1px solid #e2edf0;

  img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 10px;
  }
`;

// Point 7: Reduce the photo sizes so the sections look more balanced & precise crop
const PhotoFrame = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    border-radius: 12px;
    max-width: 320px;
    width: 100%;
    height: 380px;
    object-fit: cover;
    object-position: top center;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
    border: 3px solid #ffffff;
    background-color: #f3f4f6;
  }
`;

const AboutUs = () => {
  const { aboutPage, about, gallery: images, loading } = useSanityData();

  if (loading) return <div style={{padding: '5rem', textAlign: 'center'}}>Loading...</div>;

  return (
    <div>
      {/* Section 1: About / Introduction (Point 6: Vector on Left + Content on Right) */}
      <section className="page-section" style={{backgroundColor: '#fff', paddingTop: '4.5rem', paddingBottom: '3.5rem'}}>
        <div className="container">
          <IntroGrid>
            <VectorFrame>
              <img 
                src="/images/consulting_vector.png" 
                alt="Shirvaiker Consulting & Services Experience & Growth" 
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/consulting_vector.png';
                }}
              />
            </VectorFrame>
            <div>
              <h1 style={{fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 800, color: 'var(--color-primary)', lineHeight: 1.2}}>
                Built on experience.<br/>Growing through possibilities.
              </h1>
              <p style={{fontSize: '1.2rem', marginBottom: '1.25rem', color: '#1f2937', fontWeight: 600}}>
                Shirvaiker Consulting & Services brings together expertise across mentoring, business consulting and technology.
              </p>
              <p style={{fontSize: '1.05rem', color: '#55676e', lineHeight: 1.7}}>
                Founded on decades of professional and academic experience, Shirvaiker Consulting & Services combines human understanding, analytical thinking and technology to create practical solutions for people and organisations.
              </p>
            </div>
          </IntroGrid>
        </div>
      </section>

      {/* Section 2: Founder Section (Point 7: Reduced photo size, balanced spacing) */}
      <section id="about" className="page-section" style={{backgroundColor: '#f9fafb', padding: '5rem 0'}}>
        <div className="container">
          <h1 className="section-title">{aboutPage?.founder?.heading || "About the Founder"}</h1>
          <div className="grid-2" style={{alignItems: 'center'}}>
            <div>
              <h2 style={{color: 'var(--color-primary)', fontSize: '2rem', marginBottom: '1rem', fontWeight: 750}}>
                {aboutPage?.founder?.name || about?.fullName || "Prof. Sunil S. Shirvaiker, Founder & Managing Partner"}
              </h2>
              <p style={{marginBottom: '1rem', whiteSpace: 'pre-wrap', color: '#55676e', lineHeight: 1.7, fontSize: '1.05rem'}}>
                {aboutPage?.founder?.bio || about?.bio || `Prof. Sunil S. Shirvaiker is the Founder & Managing Partner of Shirvaiker Consulting & Services, where he also serves as Chief Mentor. His career spans nearly four decades across two interconnected worlds — high-stakes corporate leadership and elite higher education. For 24+ years he held senior roles across the pharmaceutical, research and analytics sectors, including Director of Operations and Director of Quality & Business Research at IQVIA (IMS Health India), and DGM – Strategic Business Research at Sun Pharma, with earlier roles at Novartis, Sandoz and Siemens. He then spent 14+ years as Program Director, HOD and Area Chairperson (Placements) at SVKM’s NMIMS – Nilkamal School of Mathematics, Applied Statistics & Analytics, where he continues as Visiting Faculty. He holds a B.Sc. and M.Sc. in Statistics from the University of Mumbai, a Diploma in Marketing Management from NMIMS, and a Six Sigma (IT) Green Belt. As a Mentoria-Certified Career Counsellor (Advance and Ascend levels), he blends scientific psychometric testing with real industry experience to help people move from "Clutter to Clarity." Precision in Guidance. Excellence in Performance.`}
              </p>
            </div>
            <PhotoFrame>
              {(aboutPage?.founder?.photo || about?.photo) ? (
                <img src={urlFor(aboutPage?.founder?.photo || about?.photo).width(500).url()} alt={aboutPage?.founder?.name || about?.fullName} />
              ) : (
                <img 
                  src="/1E9A3936.JPG.jpeg" 
                  alt="Prof. Sunil S. Shirvaiker"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/1E9A3936.JPG.jpeg'; }}
                />
              )}
            </PhotoFrame>
          </div>
        </div>
      </section>

      {/* Section 3: Co-Founder Section (Point 7: Reduced photo size, proper spacing maintained) */}
      <section className="page-section" style={{backgroundColor: '#fff', padding: '5rem 0'}}>
        <div className="container">
          <h1 className="section-title">{aboutPage?.coFounder?.heading || "About the Co-Founder"}</h1>
          <div className="grid-2" style={{alignItems: 'center'}}>
            <div>
              <h2 style={{color: 'var(--color-primary)', fontSize: '2rem', marginBottom: '1rem', fontWeight: 750}}>
                {aboutPage?.coFounder?.name || "Suchita S. Shirvaiker, Co-Founder & Partner – Finance & Administration"}
              </h2>
              <p style={{marginBottom: '1rem', whiteSpace: 'pre-wrap', color: '#55676e', lineHeight: 1.7, fontSize: '1.05rem'}}>
                {aboutPage?.coFounder?.bio || `A Bachelor of Commerce (1987), Suchita S. Shirvaiker brings over a decade of banking and financial operations experience to Shirvaiker Consulting & Services. She began her career at Jaideep Engineering as an Accountant, followed by 13 years at Grindlays Bank’s Customer Service Unit, where she handled customer service, transaction processing and remittance operations. As Co-Founder and Partner, she brings the same precision and discipline to Finance & Administration.`}
              </p>
            </div>
            <PhotoFrame>
              {aboutPage?.coFounder?.photo ? (
                <img src={urlFor(aboutPage.coFounder.photo).width(500).url()} alt={aboutPage?.coFounder?.name || "Suchita S. Shirvaiker"} />
              ) : (
                <img 
                  src="/SUCHITA SUNIL SHIRVAIKER.jpg.jpeg" 
                  alt="Suchita S. Shirvaiker"
                  onError={(e) => { (e.target as HTMLImageElement).src = '/SUCHITA SUNIL SHIRVAIKER.jpg.jpeg'; }}
                />
              )}
            </PhotoFrame>
          </div>
        </div>
      </section>

      {/* Section 4: Gallery */}
      {images && images.length > 0 && (
        <section id="gallery" className="page-section" style={{backgroundColor: '#f7f9fa', padding: '5rem 0'}}>
          <div className="container">
            <h1 className="section-title">{aboutPage?.galleryHeading || "Gallery"}</h1>
            <div className="grid-3">
              {images.map((img: any, idx: number) => (
                <div key={idx} className="card" style={{padding: '1rem'}}>
                  {img.image && <img src={urlFor(img.image).width(400).url()} alt={img.title} style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '4px'}} />}
                  <h3 style={{marginTop: '1rem', color: 'var(--color-primary)'}}>{img.title}</h3>
                  <p style={{fontSize: '0.9rem', opacity: 0.8}}>{img.caption}</p>
                  <span style={{fontSize: '0.75rem', backgroundColor: 'var(--color-surface)', padding: '0.2rem 0.5rem', borderRadius: '12px'}}>{img.category}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default AboutUs;
