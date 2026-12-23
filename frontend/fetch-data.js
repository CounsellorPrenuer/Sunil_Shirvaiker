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

async function fetchData() {
  console.log('Fetching data from Sanity for static build...');
  
  try {
    const siteSettings = await client.fetch('*[_type == "siteSettings"][0]');
    const about = await client.fetch('*[_type == "about"][0]');
    const services = await client.fetch('*[_type == "service"] | order(_createdAt asc)');
    const packages = await client.fetch('*[_type == "package"] | order(price asc)');
    const testimonials = await client.fetch('*[_type == "testimonial"]');
    const gallery = await client.fetch('*[_type == "galleryImage"] | order(_createdAt desc)');

    const data = {
      siteSettings,
      about,
      services,
      packages,
      testimonials,
      gallery
    };

    const outputPath = path.resolve('src', 'sanity-data.json');
    fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
    
    console.log(`Successfully fetched and wrote data to ${outputPath}`);
  } catch (error) {
    console.error('Error fetching data:', error);
    process.exit(1);
  }
}

fetchData();
