import { createClient } from '@sanity/client';
const client = createClient({
  projectId: '4cry3z15',
  dataset: 'production',
  apiVersion: '2023-05-03',
  useCdn: false,
  token: 'skS2lY2ePNLIK1hYbMhk5rJOB0MDPD9jgCv7ONF5zp39As0m9myIhn56P0b4bYQ7yXi1US16SxWo2JREkDUSD04WcoeBjTBIL6wAFb8WfUGGxxOtzjQ04eY3Ke6xCAeUr5zSCOx7ruRcSiNfS0ywXFnawrlc4JL8xWbU3v07vMNKDHAshXCr'
});

async function seed() {
  console.log('Fetching existing pages...');
  const home = await client.fetch('*[_type == "homePage"][0]');
  if (home) {
    await client.patch(home._id).set({
      hero: {
        heading: 'Experience that creates possibilities.',
        description: 'Mentoring people. Advising businesses. Enabling technology.',
        ctas: [
          { _key: 'cta1', label: 'Get in Touch', link: '/contact' },
          { _key: 'cta2', label: 'Learn More', link: '/about' }
        ]
      },
      capabilitiesHeading: 'Three capabilities. One group.',
      capabilities: [
        { _key: 'cap1', title: 'CAREER MENTORING', headline: 'Helping people find clarity and direction.', description: 'Career mentoring, counselling and development for students, professionals and individuals navigating important decisions.', cta: { label: 'Explore Mentoring ?', link: '/career-mentoring' } },
        { _key: 'cap2', title: 'CONSULTING', headline: 'Helping businesses make better decisions.', description: 'Strategic, statistical and business consulting built on experience, analysis and practical thinking.', cta: { label: 'Explore Consulting ?', link: '/consulting' } },
        { _key: 'cap3', title: 'TECHNOLOGY', headline: 'Turning business needs into digital solutions.', description: 'Websites, applications, portals, UI/UX and digital transformation solutions designed around real business requirements.', cta: { label: 'Explore Technology ?', link: '/web-tech' } }
      ]
    }).commit();
    console.log('Home patched');
  }

  const about = await client.fetch('*[_type == "aboutPage"][0]');
  if (about) {
    await client.patch(about._id).set({
      coFounder: {
        heading: 'About the Co-Founder',
        name: 'Suchita S. Shirvaiker — Director, Finance & Administration',
        bio: 'A Bachelor of Commerce (1987), Suchita brings over a decade of banking and financial operations experience to Shirvaiker Consulting Services. She began her career at Jaideep Engineering as an Accountant, followed by 13 years at Grindlays Bank\'s Customer Service Unit, where she handled customer service, transaction processing, and remittance operations. At the firm, she brings this same precision and discipline to Finance & Administration.'
      },
      galleryHeading: 'Gallery'
    }).commit();
    console.log('About patched');
  }

  console.log('Done!');
}
seed().catch(console.error);
