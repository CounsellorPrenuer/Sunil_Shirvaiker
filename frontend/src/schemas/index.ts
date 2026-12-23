const seoObject = {
  name: 'seo',
  title: 'SEO / Page Metadata',
  type: 'object',
  fields: [
    { name: 'pageTitle', type: 'string', title: 'Page Title' },
    { name: 'metaTitle', type: 'string', title: 'Meta Title' },
    { name: 'metaDescription', type: 'text', title: 'Meta Description' },
    { name: 'ogTitle', type: 'string', title: 'Open Graph Title' },
    { name: 'ogDescription', type: 'text', title: 'Open Graph Description' },
    { name: 'ogImage', type: 'image', title: 'Open Graph Image' },
    { name: 'slug', type: 'slug', title: 'Page Slug', options: { source: 'pageTitle' } },
    { name: 'noIndex', type: 'boolean', title: 'No Index', initialValue: false }
  ]
}

const ctaObject = {
  name: 'cta',
  title: 'Call to Action',
  type: 'object',
  fields: [
    { name: 'label', type: 'string', title: 'Label' },
    { name: 'link', type: 'string', title: 'Link (Routes to /contact by default)' }
  ]
}

const heroObject = {
  name: 'hero',
  title: 'Hero Section',
  type: 'object',
  fields: [
    { name: 'heading', type: 'string', title: 'Heading' },
    { name: 'subheading', type: 'string', title: 'Subheading' },
    { name: 'description', type: 'text', title: 'Description' },
    { name: 'image', type: 'image', title: 'Image' },
    { name: 'ctas', type: 'array', title: 'CTAs', of: [{ type: 'cta' }] }
  ]
}

const siteSettings = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'siteName', type: 'string', title: 'Site Name' },
    { name: 'logo', type: 'image', title: 'Logo' },
    { name: 'email', type: 'string', title: 'Email' },
    { name: 'phone', type: 'string', title: 'Phone' },
    { name: 'linkedin', type: 'url', title: 'LinkedIn URL' },
    { name: 'address', type: 'text', title: 'Address' },
    { name: 'copyrightText', type: 'string', title: 'Copyright Text' },
    { name: 'footerText', type: 'string', title: 'Footer Text' },
    { name: 'seo', type: 'seo', title: 'Global SEO Default' }
  ]
}

const navigation = {
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Title (e.g., Header Nav, Footer Nav)' },
    { name: 'links', type: 'array', title: 'Links', of: [
      { type: 'object', fields: [ { name: 'label', type: 'string' }, { name: 'url', type: 'string' } ] }
    ]}
  ]
}

const homePage = {
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    { name: 'seo', type: 'seo', title: 'SEO' },
    { name: 'hero', type: 'hero', title: 'Hero' },
    { name: 'capabilitiesHeading', type: 'string', title: 'Capabilities Section Heading' },
    { name: 'capabilities', type: 'array', title: 'Capabilities', of: [
      { type: 'object', fields: [
        { name: 'title', type: 'string', title: 'Title' },
        { name: 'headline', type: 'string', title: 'Headline' },
        { name: 'description', type: 'text', title: 'Description' },
        { name: 'image', type: 'image', title: 'Image' },
        { name: 'cta', type: 'cta', title: 'CTA' },
        { name: 'link', type: 'string', title: 'Page Link' }
      ]}
    ]},
    { name: 'clutterToClarity', type: 'object', title: 'Clutter to Clarity Section', fields: [
      { name: 'eyebrow', type: 'string', title: 'Eyebrow' },
      { name: 'heading', type: 'string', title: 'Heading' },
      { name: 'content', type: 'text', title: 'Main Content / Paragraphs' },
      { name: 'highlights', type: 'array', title: 'Highlights', of: [
        { type: 'object', fields: [
          { name: 'title', type: 'string', title: 'Title' },
          { name: 'description', type: 'text', title: 'Description' }
        ]}
      ]},
      { name: 'image', type: 'image', title: 'Image' },
      { name: 'ctas', type: 'array', title: 'CTAs', of: [{ type: 'cta' }] }
    ]},
    { name: 'statisticsSection', type: 'object', title: 'Success in Numbers Section', fields: [
      { name: 'eyebrow', type: 'string', title: 'Eyebrow' },
      { name: 'heading', type: 'string', title: 'Heading' },
      { name: 'description', type: 'text', title: 'Description' },
      { name: 'isVisible', type: 'boolean', title: 'Show Section', initialValue: true },
      { name: 'statistics', type: 'array', title: 'Statistics List', of: [
        { type: 'object', fields: [
          { name: 'number', type: 'string', title: 'Number/Value' },
          { name: 'prefix', type: 'string', title: 'Prefix' },
          { name: 'suffix', type: 'string', title: 'Suffix' },
          { name: 'label', type: 'string', title: 'Label' },
          { name: 'supportingText', type: 'string', title: 'Supporting Text' },
          { name: 'icon', type: 'image', title: 'Icon' },
          { name: 'isVisible', type: 'boolean', title: 'Visible', initialValue: true }
        ]}
      ]}
    ]},
    { name: 'partnersSection', type: 'object', title: 'Partners Section', fields: [
      { name: 'eyebrow', type: 'string', title: 'Eyebrow' },
      { name: 'heading', type: 'string', title: 'Heading' },
      { name: 'description', type: 'text', title: 'Description' },
      { name: 'isVisible', type: 'boolean', title: 'Show Section', initialValue: true },
      { name: 'partners', type: 'array', title: 'Partners List', of: [
        { type: 'object', fields: [
          { name: 'name', type: 'string', title: 'Partner Name' },
          { name: 'logo', type: 'image', title: 'Partner Logo', options: { hotspot: true } },
          { name: 'altText', type: 'string', title: 'Logo Alt Text' },
          { name: 'link', type: 'url', title: 'Partner URL' },
          { name: 'category', type: 'string', title: 'Category/Type' },
          { name: 'isVisible', type: 'boolean', title: 'Visible', initialValue: true }
        ]}
      ]}
    ]},
    { name: 'testimonialsSection', type: 'object', title: 'Testimonials Section', fields: [
      { name: 'eyebrow', type: 'string', title: 'Eyebrow' },
      { name: 'heading', type: 'string', title: 'Heading' },
      { name: 'description', type: 'text', title: 'Description' },
      { name: 'isVisible', type: 'boolean', title: 'Show Section', initialValue: true },
      { name: 'testimonialsList', type: 'array', title: 'Testimonials List', of: [
        { type: 'object', fields: [
          { name: 'quote', type: 'text', title: 'Testimonial Text' },
          { name: 'author', type: 'string', title: 'Person Name' },
          { name: 'role', type: 'string', title: 'Designation/Role' },
          { name: 'organization', type: 'string', title: 'Organization' },
          { name: 'location', type: 'string', title: 'Location' },
          { name: 'image', type: 'image', title: 'Person Image', options: { hotspot: true } },
          { name: 'altText', type: 'string', title: 'Image Alt Text' },
          { name: 'category', type: 'string', title: 'Category' },
          { name: 'isFeatured', type: 'boolean', title: 'Featured', initialValue: false },
          { name: 'isVisible', type: 'boolean', title: 'Visible', initialValue: true }
        ]}
      ]}
    ]}
  ]
}

const aboutPage = {
  name: 'aboutPage',
  title: 'About Us Page',
  type: 'document',
  fields: [
    { name: 'seo', type: 'seo', title: 'SEO' },
    { name: 'hero', type: 'hero', title: 'Hero' },
    { name: 'intro', type: 'object', title: 'Introduction', fields: [
      { name: 'heading', type: 'string' }, { name: 'text', type: 'text' }
    ]},
    { name: 'founder', type: 'object', title: 'Founder', fields: [
      { name: 'heading', type: 'string' }, { name: 'name', type: 'string' }, { name: 'bio', type: 'text' }, { name: 'photo', type: 'image' }
    ]},
    { name: 'coFounder', type: 'object', title: 'Co-Founder', fields: [
      { name: 'heading', type: 'string' }, { name: 'name', type: 'string' }, { name: 'bio', type: 'text' }, { name: 'photo', type: 'image' }
    ]},
    { name: 'galleryHeading', type: 'string', title: 'Gallery Heading' }
  ]
}

const careerMentoringPage = {
  name: 'careerMentoringPage',
  title: 'Career Mentoring Page',
  type: 'document',
  fields: [
    { name: 'seo', type: 'seo', title: 'SEO' },
    { name: 'hero', type: 'hero', title: 'Hero' },
    { name: 'whoWeWorkWith', type: 'object', title: 'Who We Work With', fields: [
      { name: 'heading', type: 'string' },
      { name: 'studentsContent', type: 'text' },
      { name: 'professionalsContent', type: 'text' }
    ]},
    { name: 'packagesHeading', type: 'string', title: 'Mentoria Packages Heading' },
    { name: 'customPlan', type: 'object', title: 'Custom Mentorship Plan', fields: [
      { name: 'heading', type: 'string' },
      { name: 'description', type: 'text' }
    ]}
  ]
}

const consultingPage = {
  name: 'consultingPage',
  title: 'Consulting Page',
  type: 'document',
  fields: [
    { name: 'seo', type: 'seo', title: 'SEO' },
    { name: 'hero', type: 'hero', title: 'Hero' },
    { name: 'consultingProcess', type: 'object', title: 'Consulting Process', fields: [
      { name: 'heading', type: 'string' },
      { name: 'steps', type: 'array', of: [
        { type: 'object', fields: [
          { name: 'stepNumber', type: 'string' },
          { name: 'title', type: 'string' },
          { name: 'description', type: 'text' }
        ]}
      ]},
      { name: 'dataInsightContent', type: 'text', title: 'Data -> Insight -> Decision -> Action Content' }
    ]},
    { name: 'ctaSection', type: 'object', title: 'Business Challenge CTA', fields: [
      { name: 'heading', type: 'string' },
      { name: 'description', type: 'text' },
      { name: 'cta', type: 'cta' }
    ]}
  ]
}

const webTechPage = {
  name: 'webTechPage',
  title: 'Web Tech Page',
  type: 'document',
  fields: [
    { name: 'seo', type: 'seo', title: 'SEO' },
    { name: 'hero', type: 'hero', title: 'Hero' },
    { name: 'servicesHeading', type: 'string', title: 'Web Services Heading' }
  ]
}

const contactPage = {
  name: 'contactPage',
  title: 'Contact Us Page',
  type: 'document',
  fields: [
    { name: 'seo', type: 'seo', title: 'SEO' },
    { name: 'heading', type: 'string', title: 'Page Heading' },
    { name: 'introText', type: 'text', title: 'Introductory Text' },
    { name: 'contactInfo', type: 'object', title: 'Contact Information Override', fields: [
      { name: 'email', type: 'string' },
      { name: 'phone', type: 'string' },
      { name: 'address', type: 'text' },
      { name: 'linkedin', type: 'url' }
    ]},
    { name: 'formSettings', type: 'object', title: 'Form Settings', fields: [
      { name: 'heading', type: 'string' },
      { name: 'description', type: 'text' },
      { name: 'fieldLabels', type: 'array', of: [{type: 'string'}], title: 'Field Labels' },
      { name: 'successMessage', type: 'string' },
      { name: 'errorMessage', type: 'string' },
      { name: 'ctaText', type: 'string' }
    ]}
  ]
}

const service = {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Title' },
    { name: 'category', type: 'string', title: 'Category', options: { list: ['Career Mentoring', 'Consulting', 'Web Tech'] } },
    { name: 'description', type: 'text', title: 'Description' },
    { name: 'whoItsFor', type: 'string', title: 'Who its for' },
    { name: 'mode', type: 'string', title: 'Mode' },
    { name: 'image', type: 'image', title: 'Service Image/Icon' },
    { name: 'icon', type: 'image', title: 'Service Icon' },
    { name: 'ctas', type: 'array', title: 'CTAs', of: [{ type: 'cta' }] },
    { name: 'order', type: 'number', title: 'Order' }
  ]
}

const mentoringPackage = {
  name: 'mentoringPackage',
  title: 'Mentoring Package',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Package Name' },
    { name: 'category', type: 'string', title: 'Package Category/Tab' },
    { name: 'price', type: 'string', title: 'Price' },
    { name: 'description', type: 'text', title: 'Description' },
    { name: 'features', type: 'array', title: 'Features', of: [{type: 'string'}] },
    { name: 'isPopular', type: 'boolean', title: 'Is Popular' },
    { name: 'ctas', type: 'array', title: 'CTAs', of: [{ type: 'cta' }] },
    { name: 'order', type: 'number', title: 'Order' }
  ]
}

const customMentorshipPlan = {
  name: 'customMentorshipPlan',
  title: 'Custom Mentorship Plan / AddOn',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Title' },
    { name: 'price', type: 'string', title: 'Price' },
    { name: 'description', type: 'text', title: 'Description' },
    { name: 'features', type: 'array', title: 'Features', of: [{type: 'string'}] },
    { name: 'ctas', type: 'array', title: 'CTAs', of: [{ type: 'cta' }] },
    { name: 'order', type: 'number', title: 'Order' }
  ]
}

const testimonial = {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'author', type: 'string', title: 'Person Name' },
    { name: 'role', type: 'string', title: 'Designation' },
    { name: 'quote', type: 'text', title: 'Testimonial Text' },
    { name: 'image', type: 'image', title: 'Testimonial Image' },
    { name: 'tags', type: 'array', title: 'Categories/Tags', of: [{type: 'string'}] },
    { name: 'order', type: 'number', title: 'Order' }
  ]
}

const partner = {
  name: 'partner',
  title: 'Partner',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'Partner Name' },
    { name: 'logo', type: 'image', title: 'Partner Logo' },
    { name: 'link', type: 'url', title: 'Partner Link' },
    { name: 'order', type: 'number', title: 'Order' }
  ]
}

const statistic = {
  name: 'statistic',
  title: 'Statistic',
  type: 'document',
  fields: [
    { name: 'number', type: 'string', title: 'Statistic Number' },
    { name: 'label', type: 'string', title: 'Statistic Label' },
    { name: 'order', type: 'number', title: 'Order' }
  ]
}

const galleryItem = {
  name: 'galleryItem',
  title: 'Gallery Item',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', title: 'Title' },
    { name: 'caption', type: 'text', title: 'Caption' },
    { name: 'category', type: 'string', title: 'Category' },
    { name: 'image', type: 'image', title: 'Image' },
    { name: 'link', type: 'url', title: 'Gallery Link' },
    { name: 'order', type: 'number', title: 'Order' }
  ]
}

export const schemas = [
  seoObject, ctaObject, heroObject,
  siteSettings, navigation,
  homePage, aboutPage, careerMentoringPage, consultingPage, webTechPage, contactPage,
  service, mentoringPackage, customMentorshipPlan, testimonial, partner, statistic, galleryItem
]
