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

const uploadImage = async (filePath) => {
  const absolutePath = path.resolve(filePath);
  if (!fs.existsSync(absolutePath)) {
    console.warn(`File not found: ${absolutePath}`);
    return null;
  }
  const stream = fs.createReadStream(absolutePath);
  try {
    const asset = await client.assets.upload('image', stream, { filename: path.basename(filePath) });
    return {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: asset._id
      }
    };
  } catch (error) {
    console.error(`Upload failed for ${filePath}:`, error);
    return null;
  }
};

async function seedData() {
  console.log('Starting seed process for photos and full content...');
  
  const basePath = 'c:/Users/Mihika/OneDrive/Desktop/Internship/Sunil_Shirvaiker';

  // Upload About photo
  const aboutImage = await uploadImage(path.join(basePath, 'IMG_abdul_kalam_award.JPG.jpeg'));
  
  // Create SiteSettings
  const siteSettings = {
    _type: 'siteSettings',
    _id: 'siteSettings',
    brandName: 'Shirvaiker Strategic Consulting',
    tagline: 'Clutter to Clarity',
    strapline: 'Precision in Guidance, Excellence in Performance',
    shortAbout: 'Shirvaiker Strategic Consulting is a mentoring and advisory practice founded by Prof. Sunil S. Shirvaiker, blending nearly four decades of corporate leadership and higher-education experience. We help individuals and organisations move from "Clutter to Clarity" through evidence-based, precision-led guidance. Our work spans career counselling, statistics and quality (Six Sigma / SPC) consulting, combining scientific psychometric tools with real-world industry insight. Whether guiding a student’s stream choice or sharpening an organisation’s analytical rigour, our approach is calculated, personalised and outcome-focused. Strategy-led growth is at the heart of everything we do.'
  };
  await client.createOrReplace(siteSettings);
  console.log('Site Settings created');

  // Create About
  const aboutContent = {
    _type: 'about',
    _id: 'aboutContent',
    fullName: 'Prof. Sunil S. Shirvaiker',
    bio: 'I am Prof. Sunil S. Shirvaiker, Founder & Chief Mentor of Shirvaiker Strategic Consulting. My career spans nearly four decades across two interconnected worlds — high-stakes corporate leadership and elite higher education. For 24+ years I held senior roles across the pharmaceutical, research and analytics sectors, including Director of Operations and Director of Quality & Business Research at IQVIA (IMS Health India), and DGM – Strategic Business Research at Sun Pharma, with earlier roles at Novartis, Sandoz and Siemens. I then spent over 13 years as Program Director, HOD and Area Chairperson (Placements) at SVKM’s NMIMS – Nilkamal School of Mathematics, Applied Statistics & Analytics, where I continue as Visiting Faculty. I hold a B.Sc. and M.Sc. in Statistics from the University of Mumbai, a Diploma in Marketing Management from NMIMS, and a Six Sigma (IT) Green Belt. As a Mentoria-Certified Career Counsellor (Advance and Ascend levels), I blend scientific psychometric testing with real industry experience to help people move from “Clutter to Clarity.” Precision in Guidance. Excellence in Performance.',
    photo: aboutImage
  };
  await client.createOrReplace(aboutContent);
  console.log('About content created');

  // Create Testimonials
  const testimonials = [
    { quote: "Sunil Sir is a very friendly guide and motivating career counsellor. His guidance helped me understand my goals clearly and choose the right career path with confidence.", author: "Pratiksha Almelkar", role: "Class 11 Student" },
    { quote: "Thank you so much sir for such a wonderful session. It helped me a lot to know about myself and changed my perspective in a positive direction.", author: "Gouri Shelake", role: "Working Professional" },
    { quote: "Shirvaiker Sir has been instrumental in guiding me and helping me make the right decisions at every stage of my career. Right from choosing the BSc Applied Statistics and Analytics program at NMIMS, even before the whole AI boom...", author: "Rhea Mirchandani", role: "Vice President – Data Strategy Lead, JPMorganChase" },
    { quote: "Shirvaiker Sir has been an excellent mentor and teacher throughout my academic journey. His teaching is clear, well-structured, and focused on building a strong understanding of concepts.", author: "Kavish Jain", role: "B.Sc. Applied Statistics & Analytics, NMIMS" }
  ];
  for (const t of testimonials) {
    await client.create({ _type: 'testimonial', ...t });
  }
  console.log('Testimonials created');

  // Gallery Photos
  const galleryImages = [
    { file: 'IMG_abdul_kalam_award.JPG.jpeg', title: 'Best Faculty Award', caption: 'Receiving the Best Faculty Award (Statistics) from Dr. A.P.J. Abdul Kalam', category: 'Recent Event' },
    { file: 'DSC_0032.JPG.jpeg', title: 'ICS 2023 Dais', caption: 'On the dais at the International Conference on Statistics (ICS 2023)', category: 'Recent Event' },
    { file: '1E9A3936.JPG.jpeg', title: 'OPEN ASIA', caption: 'Addressing delegates at the 1st Open Science Forum (OPEN ASIA)', category: 'Recent Event' },
    { file: 'DSC_0078.JPG.jpeg', title: 'Panel Session', caption: 'Panel session on mathematical & statistical applications', category: 'Recent Event' },
    { file: '1E9A3887.JPG.jpeg', title: 'OPEN ASIA Podium', caption: 'At the podium, 1st Open Science Forum (OPEN ASIA)', category: 'Recent Event' },
    { file: 'IMS_Photo5_fixed.JPG.jpeg', title: 'Best Performance Award', caption: 'Receiving the Best Performance Award from Dave Carlucci', category: 'Archival' },
    { file: 'Sankhyiki_Photo1_fixed.JPG.jpeg', title: 'Sankhyiki Panel', caption: 'On the panel at a Sankhyiki event', category: 'Archival' },
    { file: 'Sandoz_Photo7_fixed.JPG.jpeg', title: 'Sandoz Event', caption: 'Addressing an audience at a Sandoz event', category: 'Archival' },
    { file: 'Sandoz_Photo6_fixed.JPG.jpeg', title: 'Sandoz Networking', caption: 'In conversation at a Sandoz networking event', category: 'Archival' },
    { file: 'IMS_Health_Photo_2_fixed.JPG.jpeg', title: 'IMS Health', caption: 'With colleagues at an IMS Health office', category: 'Archival' },
    { file: 'Sandoz_Photo3_fixed.JPG.jpeg', title: 'Sandoz Team', caption: 'Team photograph, Sandoz', category: 'Archival' },
    { file: 'Sandoz_Photo4_fixed.JPG.jpeg', title: 'Sandoz Product Event', caption: 'At a Sandoz product event', category: 'Archival' }
  ];

  for (const item of galleryImages) {
    const uploaded = await uploadImage(path.join(basePath, item.file));
    if (uploaded) {
      await client.create({
        _type: 'galleryImage',
        title: item.title,
        category: item.category,
        image: uploaded
      });
      console.log(`Uploaded gallery image: ${item.file}`);
    }
  }
  
  console.log('Seeding process completed!');
}

seedData().catch(console.error);
