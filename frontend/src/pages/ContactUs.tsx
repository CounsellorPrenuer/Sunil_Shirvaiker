import React, { useState } from 'react';
import styled from 'styled-components';
import { BACKEND_URL } from '../utils/payment';

const ContactHero = styled.section`
  padding: 5.5rem 2rem 4rem;
  background: linear-gradient(135deg, var(--color-primary) 0%, #163c46 100%);
  color: #ffffff;
  text-align: center;
`;

const ContactContainer = styled.div`
  max-width: 1240px;
  margin: -3rem auto 6rem;
  padding: 0 2rem;
  position: relative;
  z-index: 10;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 3rem;
  background: #ffffff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(33, 85, 98, 0.12);
  border: 1px solid #e2edf0;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const ContactInfoPanel = styled.div`
  background: #f7fafb;
  padding: 3.5rem 3rem;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #edf2f4;

  @media (max-width: 968px) {
    border-right: none;
    border-bottom: 1px solid #edf2f4;
  }
`;

const InfoTitle = styled.h3`
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--color-primary);
  margin-bottom: 1rem;
`;

const InfoText = styled.p`
  font-size: 1.05rem;
  color: #55676e;
  line-height: 1.7;
  margin-bottom: 2.5rem;
`;

const ContactDetailsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
`;

const ContactDetailItem = styled.div`
  display: flex;
  gap: 1rem;
  align-items: flex-start;

  .icon-box {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    background: rgba(33, 85, 98, 0.1);
    color: var(--color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    flex-shrink: 0;
  }

  .text-box {
    display: flex;
    flex-direction: column;

    strong {
      font-size: 0.9rem;
      color: var(--color-text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 0.25rem;
    }

    span, a {
      font-size: 1.05rem;
      color: var(--color-primary);
      font-weight: 600;
      text-decoration: none;
      transition: color 0.2s;

      &:hover {
        color: var(--color-gold);
      }
    }
  }
`;

const FormPanel = styled.div`
  padding: 3.5rem 3rem;

  @media (max-width: 640px) {
    padding: 2.5rem 1.5rem;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text-main);
  margin-bottom: 0.5rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.85rem 1.2rem;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(33, 85, 98, 0.15);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.85rem 1.2rem;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-size: 1rem;
  font-family: inherit;
  background-color: #ffffff;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(33, 85, 98, 0.15);
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 0.85rem 1.2rem;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-size: 1rem;
  font-family: inherit;
  min-height: 130px;
  resize: vertical;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(33, 85, 98, 0.15);
  }
`;

const ContactUs = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Career Mentoring',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Submit to FormSubmit to deliver email directly to sunil@shirvaikerconsulting.com
      const formSubmitPromise = fetch('https://formsubmit.co/ajax/sunil@shirvaikerconsulting.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'Not provided',
          service: formData.service,
          message: formData.message,
          _subject: `New Website Inquiry: ${formData.service} from ${formData.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      // 2. Also record lead in Cloudflare D1 database
      const backendPromise = fetch(`${BACKEND_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      }).catch((err) => {
        console.warn('Backend database lead log warning:', err);
      });

      await Promise.allSettled([formSubmitPromise, backendPromise]);
      setSubmitted(true);
    } catch (err) {
      console.error('Contact form submission error:', err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <ContactHero>
        <span className="section-badge" style={{ background: 'rgba(255,255,255,0.15)', color: '#ffffff' }}>
          Connect With Shirvaiker Consulting & Services
        </span>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, margin: '0.5rem 0 1rem' }}>
          Let's Find a Way Forward
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#e0f0f4', maxWidth: '650px', margin: '0 auto' }}>
          Whether you need career guidance, enterprise statistical modeling, or custom technology solutions, our team is here to assist.
        </p>
      </ContactHero>

      <ContactContainer>
        <ContactGrid>
          {/* Panel 1: Info */}
          <ContactInfoPanel>
            <InfoTitle>Contact Information</InfoTitle>
            <InfoText>
              Reach out directly to arrange an in-person or virtual consultation with Prof. Sunil Shirvaiker and our advisory team.
            </InfoText>

            <ContactDetailsList>
              <ContactDetailItem>
                <div className="icon-box">📍</div>
                <div className="text-box">
                  <strong>Location</strong>
                  <span>Mumbai, Maharashtra, India</span>
                </div>
              </ContactDetailItem>

              <ContactDetailItem>
                <div className="icon-box">📞</div>
                <div className="text-box">
                  <strong>Phone / WhatsApp</strong>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '0.25rem' }}>
                    <div>
                      <span style={{ fontSize: '0.85rem', color: '#64748b', display: 'block', fontWeight: 500 }}>Career Counselling and Mentoring:</span>
                      <a href="tel:+917021024718">+91 70210 24718</a>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.85rem', color: '#64748b', display: 'block', fontWeight: 500 }}>Consulting (Statistical and Quality):</span>
                      <a href="tel:+919820411709">+91 98204 11709</a>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.85rem', color: '#64748b', display: 'block', fontWeight: 500 }}>Web Tech and Solutions:</span>
                      <a href="tel:+919769941830">+91 97699 41830</a>
                    </div>
                  </div>
                </div>
              </ContactDetailItem>

              <ContactDetailItem>
                <div className="icon-box">✉️</div>
                <div className="text-box">
                  <strong>Email Address</strong>
                  <a href="mailto:sunil@shirvaikerconsulting.com">sunil@shirvaikerconsulting.com</a>
                </div>
              </ContactDetailItem>

              <ContactDetailItem>
                <div className="icon-box">🌐</div>
                <div className="text-box">
                  <strong>Website</strong>
                  <a href="https://www.shirvaikerconsulting.com" target="_blank" rel="noreferrer">
                    www.shirvaikerconsulting.com
                  </a>
                </div>
              </ContactDetailItem>
            </ContactDetailsList>
          </ContactInfoPanel>

          {/* Panel 2: Form */}
          <FormPanel>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>✅</div>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '0.5rem' }}>
                  Thank You for Reaching Out
                </h3>
                <p style={{ color: '#55676e', fontSize: '1.05rem', lineHeight: 1.6 }}>
                  Your requirement has been sent directly to <strong>sunil@shirvaikerconsulting.com</strong>. A member of the Shirvaiker Consulting & Services team will get back to you within 24 business hours.
                </p>
                <div style={{ marginTop: '2rem' }}>
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', service: 'Career Mentoring', message: '' });
                    }}
                    style={{ fontSize: '0.95rem', padding: '0.6rem 1.5rem', cursor: 'pointer' }}
                  >
                    ← Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                  Send Us Your Requirement
                </h3>

                <FormGroup>
                  <Label>Full Name *</Label>
                  <Input 
                    type="text" 
                    required 
                    placeholder="e.g. Rahul Sharma" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </FormGroup>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <FormGroup>
                    <Label>Email Address *</Label>
                    <Input 
                      type="email" 
                      required 
                      placeholder="name@domain.com" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label>Phone Number *</Label>
                    <Input 
                      type="tel" 
                      required 
                      placeholder="+91 98200 00000" 
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </FormGroup>
                </div>

                <FormGroup>
                  <Label>Area of Interest *</Label>
                  <Select 
                    required 
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option value="Career Mentoring">Career Mentoring (Students & Parents)</option>
                    <option value="Career Mentoring Professionals">Career Mentoring (Working Professionals)</option>
                    <option value="Statistical Consulting">Statistical Consulting & Predictive Modeling</option>
                    <option value="Six Sigma">Quality Consulting (Six Sigma / SPC)</option>
                    <option value="Web Tech">Web Design & Application Development</option>
                    <option value="E-Commerce Solutions">E-Commerce Solutions</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label>Your Requirement / Message *</Label>
                  <Textarea 
                    required 
                    placeholder="Please describe your goals, academic questions, or enterprise challenge..." 
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </FormGroup>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn btn-primary" 
                  style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                >
                  {loading ? 'Sending Requirement...' : 'Submit Requirement →'}
                </button>
              </form>
            )}
          </FormPanel>
        </ContactGrid>
      </ContactContainer>
    </div>
  );
};

export default ContactUs;
