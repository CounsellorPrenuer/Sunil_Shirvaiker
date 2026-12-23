import { createClient } from '@sanity/client';
const client = createClient({
  projectId: '4cry3z15',
  dataset: 'production',
  apiVersion: '2023-05-03',
  useCdn: false,
  token: 'skS2lY2ePNLIK1hYbMhk5rJOB0MDPD9jgCv7ONF5zp39As0m9myIhn56P0b4bYQ7yXi1US16SxWo2JREkDUSD04WcoeBjTBIL6wAFb8WfUGGxxOtzjQ04eY3Ke6xCAeUr5zSCOx7ruRcSiNfS0ywXFnawrlc4JL8xWbU3v07vMNKDHAshXCr'
});

async function migrateAll() {
  console.log('Migrating packages...');
  const oldPkgs = await client.fetch('*[_type == "package"]');
  for (let pkg of oldPkgs) {
    await client.create({
      _type: 'mentoringPackage',
      title: pkg.title,
      category: pkg.targetAudience,
      price: pkg.price,
      features: pkg.features,
      isPopular: pkg.isPopular
    });
  }

  console.log('Migrating gallery...');
  const oldGals = await client.fetch('*[_type == "galleryImage"]');
  for (let gal of oldGals) {
    await client.create({
      _type: 'galleryItem',
      title: gal.title,
      category: gal.category,
      image: gal.image
    });
  }
  
  console.log('Creating default singleton pages...');
  const pages = ['homePage', 'careerMentoringPage', 'consultingPage', 'webTechPage', 'contactPage'];
  for (let p of pages) {
    const existing = await client.fetch('*[_type == "' + p + '"][0]');
    if (!existing) {
      await client.create({ _type: p });
    }
  }

  const settings = await client.fetch('*[_type == "siteSettings"][0]');
  if (settings && settings.brandName && !settings.siteName) {
    await client.patch(settings._id).set({siteName: settings.brandName}).commit();
  }

  console.log('Done!');
}
migrateAll().catch(console.error);
