import { createClient } from '@sanity/client';
import fs from 'fs';
import path from 'path';

const client = createClient({
  projectId: '4cry3z15',
  dataset: 'production',
  useCdn: false,
  apiVersion: '2023-05-03',
  token: 'skLzCObrss71tXqQS4N8nX8sMnKGR2l2ZmGQLTVXgBjBFMF4OBPkBsJRBbIJKCXDFMS1pizwczwsM0pk4LVfaixFsPAxdrucUx0ARlcDjRyfmHaOUfH233pywoSUqxU0SJby3jZVP5YdknS5oP2EdOJP9dogugkWjlgxsRkq4jwzBGZDrotw',
});

const packages = [
  {
    _type: 'package',
    title: 'Discover',
    targetAudience: '8-9 STUDENTS',
    price: '₹5,500',
    features: [
      'Psychometric assessment to measure your interests',
      '1 career counselling session with Mentoria\'s expert career coaches',
      'Lifetime access to Knowledge Gateway',
      'Invites to live webinars by industry experts'
    ],
    isPopular: false
  },
  {
    _type: 'package',
    title: 'Discover Plus+',
    targetAudience: '8-9 STUDENTS',
    price: '₹15,000',
    features: [
      'Psychometric assessments to measure your interests, personality and abilities',
      '8 career counselling sessions (1 every year) with Mentoria\'s expert career coaches until graduation',
      'Lifetime access to Knowledge Gateway',
      'Invites to live webinars by industry experts',
      'Customised reports after each session with education pathways',
      'Guidance on studying abroad',
      'CV building during internships/graduation'
    ],
    isPopular: true
  },
  {
    _type: 'package',
    title: 'Achieve Online',
    targetAudience: '10-12 STUDENTS',
    price: '₹5,999',
    features: [
      'Psychometric assessment to measure your interests, personality and abilities',
      '1 career counselling session',
      'Lifetime access to Knowledge Gateway',
      'Pre-recorded webinars by industry experts'
    ],
    isPopular: false
  },
  {
    _type: 'package',
    title: 'Achieve Plus+',
    targetAudience: '10-12 STUDENTS',
    price: '₹10,599',
    features: [
      'Psychometric assessment to measure your interests, personality and abilities',
      '4 career counselling sessions',
      'Lifetime access to Knowledge Gateway',
      'Attend live webinars by industry experts',
      'Customised reports after each session with education pathways',
      'Guidance on studying abroad',
      'CV reviews during internships/graduation'
    ],
    isPopular: true
  },
  {
    _type: 'package',
    title: 'Ascend Online',
    targetAudience: 'COLLEGE GRADUATES',
    price: '₹6,499',
    features: [
      'Psychometric assessment to measure your interests, personality and abilities',
      '1 career counselling session',
      'Lifetime access to Knowledge Gateway',
      'Pre-recorded webinars by industry experts'
    ],
    isPopular: false
  },
  {
    _type: 'package',
    title: 'Ascend Plus+',
    targetAudience: 'COLLEGE GRADUATES',
    price: '₹10,599',
    features: [
      'Psychometric assessment to measure your interests, personality and abilities',
      '3 career counselling sessions',
      'Lifetime access to Knowledge Gateway',
      'Attend live webinars by industry experts',
      'Customised reports after each session with information on certificate/online courses',
      'Guidance on studying abroad',
      'CV reviews for job application'
    ],
    isPopular: true
  },
  {
    _type: 'package',
    title: 'Ascend Online',
    targetAudience: 'WORKING PROFESSIONALS',
    price: '₹6,499',
    features: [
      'Psychometric assessment to measure your interests, personality and abilities',
      '1 career counselling session',
      'Lifetime access to Knowledge Gateway',
      'Pre-recorded webinars by industry experts'
    ],
    isPopular: false
  },
  {
    _type: 'package',
    title: 'Ascend Plus+',
    targetAudience: 'WORKING PROFESSIONALS',
    price: '₹10,599',
    features: [
      'Psychometric assessment to measure your interests, personality and abilities',
      '3 career counselling sessions',
      'Lifetime access to Knowledge Gateway',
      'Attend live webinars by industry experts',
      'Customised reports after each session with information on certificate/online courses',
      'Guidance on studying abroad',
      'CV reviews for job application'
    ],
    isPopular: true
  }
];

const services = [
  {
    _type: 'service',
    title: 'Career Counselling & Guidance',
    description: 'Evidence-based career counselling that blends scientific psychometric assessment with decades of cross-industry insight. We build personalised, multi-year roadmaps that align an individual’s interests, personality and abilities with real market demand — from stream selection to executive career pivots.',
    whoItsFor: 'School students (Grades 8–12), college graduates & postgraduates, and working professionals.',
    mode: 'Hybrid (online & offline)',
    contact: '+91 70210 24718 | Email: counselling@shirvaikerconsulting.com'
  },
  {
    _type: 'service',
    title: 'Admission & Stream Guidance',
    description: 'Focused guidance at every academic crossroad — from school stream selection through to undergraduate course choices and postgraduate decisions. We help students and parents decode the options, weigh specialisations and institutions, and match them to aptitude and long-term goals, reducing guesswork at critical decision points.',
    whoItsFor: 'School students and their parents; college aspirants; and college undergraduates deciding on postgraduate studies and specialisations.',
    mode: 'Hybrid',
    contact: '+91 70210 24718 | Email: counselling@shirvaikerconsulting.com'
  },
  {
    _type: 'service',
    title: 'Statistical Consulting',
    description: 'Applied statistical consulting for industry — using rigorous data analysis, statistical and predictive modelling, forecasting and research methods to solve a wide range of business problems. Backed by decades of corporate research and analytics experience across the pharmaceutical, financial-services, market-research and manufacturing sectors, we help organisations turn data into confident decisions.',
    whoItsFor: 'Companies and organisations across sectors seeking to solve data, analytics and business problems.',
    mode: 'Hybrid',
    contact: '+91 98204 11709 | Email: consulting@shirvaikerconsulting.com'
  },
  {
    _type: 'service',
    title: 'Quality Consulting — Six Sigma / SPC',
    description: 'Practical quality-management consulting in Six Sigma and Statistical Process Control, translating rigorous methodology into measurable process improvement.',
    whoItsFor: 'Organisations, teams and professionals seeking process excellence.',
    mode: 'Hybrid',
    contact: '+91 98204 11709 | Email: consulting@shirvaikerconsulting.com'
  }
];

async function seedData() {
  console.log('Starting seed process...');
  
  for (const pkg of packages) {
    await client.create(pkg);
    console.log(`Created package: ${pkg.title} for ${pkg.targetAudience}`);
  }
  
  for (const svc of services) {
    await client.create(svc);
    console.log(`Created service: ${svc.title}`);
  }
  
  console.log('Seeding completed successfully!');
}

seedData().catch(console.error);
