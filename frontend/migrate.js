import { createClient } from '@sanity/client';
const client = createClient({
  projectId: '4cry3z15',
  dataset: 'production',
  apiVersion: '2023-05-03',
  useCdn: false,
  token: 'skS2lY2ePNLIK1hYbMhk5rJOB0MDPD9jgCv7ONF5zp39As0m9myIhn56P0b4bYQ7yXi1US16SxWo2JREkDUSD04WcoeBjTBIL6wAFb8WfUGGxxOtzjQ04eY3Ke6xCAeUr5zSCOx7ruRcSiNfS0ywXFnawrlc4JL8xWbU3v07vMNKDHAshXCr'
});
async function migrate() {
  const oldAbout = await client.fetch('*[_type == "about"][0]');
  if (oldAbout) {
    await client.create({
      _type: 'aboutPage',
      founder: {
        heading: 'About the Founder',
        name: oldAbout.fullName,
        bio: oldAbout.bio,
        photo: oldAbout.photo
      }
    });
    console.log('Done!');
  }
}
migrate();
