(() => {
  const defaults = {
    visibility: {
      hero: true, evolution: true, approach: true, team: true, work: true,
      locations: true, capabilities: true, fabricRange: true, whyChoose: true,
      samples: true, discovery: true, commitment: true
    },
    hero: {
      eyebrow: 'About Karan Clothing',
      heading: 'A Textile Journey Since 1998.',
      paragraphs: [
        'From our beginnings as Karan Traders in Delhi to becoming Karan Clothing Private Limited, our journey has been shaped by experience, fabric expertise, and a commitment to serving businesses across India.',
        'Today, we bring together fabric sourcing, our own manufacturing and processing operations, and ready-stock availability to support diverse business requirements.'
      ],
      primaryLabel: 'Explore Our Fabrics', primaryHref: 'shop.html',
      secondaryLabel: 'Our Journey', secondaryHref: '#aboutEvolution',
      imageMain: 'asset-08.jpeg', imageMainAlt: 'Printed fabric from the Karan Clothing collection',
      imageDetail: 'asset-16.jpeg', imageDetailAlt: 'Embroidered fabric detail', stampTitle: 'Since', stampText: '1998'
    },
    evolution: {
      eyebrow: 'Our Evolution', heading: 'From Karan Traders to Karan Clothing Private Limited.',
      description: 'What began in 1998 as a proprietorship business dealing primarily in winter fabrics has grown into Karan Clothing Private Limited, with expanded fabric categories, warehousing, manufacturing and supply operations across India.',
      milestones: [
        { year: '1998', title: 'Karan Traders', description: 'Started in Delhi as a proprietorship business, primarily dealing in winter fabrics.' },
        { year: '2017', title: 'Panipat Branch', description: 'Opened our first branch and warehouse in Panipat, Haryana, to strengthen our supply network across North India.' },
        { year: '2023', title: 'Surat Manufacturing', description: 'Established our warehouse and own manufacturing and processing unit in Surat, Gujarat, supporting fabric production and South India supply.' },
        { year: '2024', title: 'Karan Clothing Private Limited', description: 'The business was incorporated as a Private Limited company under the name Karan Clothing Private Limited.' },
        { year: '2025', title: 'Ghaziabad-Loni Branch', description: 'Expanded our regional presence with a sub-branch in Ghaziabad-Loni, Uttar Pradesh, to serve growing fabric demand.' }
      ]
    },
    approach: {
      eyebrow: 'A Fabric Partner', heading: 'Good Sourcing Starts With Understanding Your Needs.',
      description: 'Every business has different fabric requirements. From understanding your application and quantity to exploring suitable fabrics and colours, we focus on helping you find options that match your needs.\n\nOur experience across fabric trading, sourcing, manufacturing and distribution helps us support businesses at different stages of their requirements.',
      tags: ['Clothing Brands', 'Wholesalers', 'Manufacturers', 'Designers', 'Businesses'],
      image: 'asset-18.jpeg', imageAlt: 'Fabric options and colours for clothing businesses',
      captionEyebrow: 'The people we work with', caption: 'Every business brings a different brief.'
    },
    team: {
      eyebrow: 'Meet the People Behind Karan Clothing', heading: 'The People Behind Every Fabric.',
      description: 'Behind every fabric requirement is a team focused on understanding business needs, exploring suitable options and supporting customers throughout their sourcing journey.',
      members: [
        { name: '', role: 'Founder', image: '', imageAlt: '' },
        { name: '', role: 'Managing Director', image: '', imageAlt: '' },
        { name: '', role: 'Director', image: '', imageAlt: '' },
        { name: '', role: 'Manager', image: '', imageAlt: '' }
      ]
    },
    work: {
      eyebrow: 'How We Work', heading: 'Personal Attention. Practical Fabric Support.',
      cards: [
        { title: 'Understand Your Requirements', description: 'We begin by understanding your fabric application, preferred colours, quantity and other business requirements.' },
        { title: 'Explore Fabric Possibilities', description: 'Explore suitable fabric varieties, available colours and sourcing options based on your requirements.' },
        { title: 'Source With Confidence', description: 'With our experience, ready-stock availability and manufacturing support, we help you move forward with greater clarity.' }
      ]
    },
    locations: {
      eyebrow: 'Serving Businesses Across India', heading: 'Our Locations.',
      description: 'Connect with our team across our business locations for fabric sourcing, samples and business enquiries.',
      items: [
        { id: 'delhi', name: 'Delhi', role: 'Head Office', region: 'Delhi, India', description: 'Main office and business operations.', mapUrl: '' },
        { id: 'surat', name: 'Surat', role: 'Manufacturing & Processing', region: 'Surat, Gujarat, India', description: 'Our own manufacturing unit, warehouse and processing operations supporting South India supply.', mapUrl: '' },
        { id: 'panipat', name: 'Panipat', role: 'North India Warehouse', region: 'Panipat, Haryana, India', description: 'Warehouse and distribution operations serving North India.', mapUrl: '' },
        { id: 'ghaziabad-loni', name: 'Ghaziabad-Loni', role: 'Regional Branch', region: 'Ghaziabad-Loni, Uttar Pradesh, India', description: 'Regional presence supporting fabric requirements in Uttar Pradesh and nearby markets.', mapUrl: '' }
      ]
    },
    capabilities: {
      eyebrow: 'Our Capabilities', heading: 'Manufacturing. Stocking. Supplying.',
      description: 'From our own manufacturing and processing operations in Surat to ready-stock availability across most fabric categories, we bring together fabric variety, warehousing and supply capabilities to support businesses across India.',
      features: [
        { title: 'Own Manufacturing', description: 'Our own manufacturing and processing unit in Surat, Gujarat, supports fabric production and processing operations.' },
        { title: 'Ready Stock Availability Across Most Fabric Categories', description: 'With approximately 20 KG to 2,000 KG available per colour across most fabrics, we help businesses source their requirements with greater flexibility and convenience.' },
        { title: 'Pan India Supply', description: 'Business locations and warehousing operations that support fabric supply across different regions of India.' }
      ]
    },
    fabricRange: {
      eyebrow: 'Our Fabric Range', heading: 'A Wide Range of Fabrics for Diverse Needs.',
      description: 'Explore fabric varieties across different textures, constructions and applications, supported by our sourcing and manufacturing capabilities.',
      categories: [
        { name: 'Knits', image: 'asset-06.jpeg', href: 'shop.html?q=Knits' },
        { name: 'Spandex', image: 'asset-03.jpeg', href: 'shop.html?q=Spandex' },
        { name: 'Lycra', image: 'asset-03.jpeg', href: 'shop.html?q=Lycra' },
        { name: 'Bonding', image: 'asset-07.jpeg', href: 'shop.html?q=Bonding' },
        { name: 'Fake Cotton', image: 'asset-04.jpeg', href: 'shop.html?q=Fake%20Cotton' },
        { name: 'Linen', image: 'asset-05.jpeg', href: 'shop.html?q=Linen' },
        { name: 'Interlock', image: 'asset-06.jpeg', href: 'shop.html?q=Interlock' },
        { name: 'Sinker', image: 'asset-06.jpeg', href: 'shop.html?q=Sinker' },
        { name: 'Scuba', image: 'asset-07.jpeg', href: 'shop.html?q=Scuba' },
        { name: 'TPU', image: 'asset-07.jpeg', href: 'shop.html?q=TPU' },
        { name: 'Winter Fabrics', image: 'asset-08.jpeg', href: 'shop.html?q=Winter%20Fabrics' },
        { name: 'Polyester', image: 'asset-08.jpeg', href: 'shop.html?q=Polyester' }
      ]
    },
    whyChoose: {
      eyebrow: 'Why Choose Karan Clothing', heading: 'Experience and Support for Every Fabric Requirement.',
      points: [
        { title: 'Proven Experience', description: 'Established in 1998, with a long-standing journey in the textile business.' },
        { title: 'Wide Variety', description: 'Multiple fabric categories, varieties and colour options.' },
        { title: 'Ready Stock', description: 'Approximately 20 KG to 2,000 KG per colour across most fabrics, depending on availability.' },
        { title: 'Manufacturing Support', description: 'Own manufacturing and processing operations in Surat.' },
        { title: 'Strong Supply Network', description: 'Business locations across Delhi, Panipat, Surat and Ghaziabad-Loni, serving customers across India.' }
      ]
    },
    samples: {
      eyebrow: 'See It. Feel It. Source It.', heading: 'Bring the Fabric Into Your Decision.',
      description: 'Choosing the right fabric starts with understanding its texture, colour and finish. Request a sample to explore the fabric more closely and discuss your requirements with our team.',
      buttonLabel: 'Request Fabric Samples', buttonHref: 'samples.html', image: 'asset-01.jpeg', imageAlt: 'Lightweight fabric available to explore'
    },
    discovery: {
      eyebrow: 'Discover Karan Clothing', heading: 'Explore Fabrics, Ideas and Updates.',
      description: 'Discover fabric varieties, sourcing insights and updates from Karan Clothing to support your next business requirement.',
      cards: [
        { label: 'News & Updates', title: 'See what’s new', description: 'Fabric arrivals and updates from Karan Clothing', image: 'asset-11.jpeg', href: 'news.html' },
        { label: 'The Journal', title: 'Ideas for your next range', description: 'Explore fabric notes and collection inspiration', image: 'asset-09.jpeg', href: 'blog.html' },
        { label: 'Fabric Collection', title: 'Find your fabric', description: 'Browse by colour, fabrication and design', image: 'asset-05.jpeg', href: 'shop.html' }
      ]
    },
    commitment: {
      eyebrow: 'Our Commitment', heading: 'Your Trusted Fabric Partner, Today and for the Years Ahead.',
      paragraphs: [
        'Since 1998, our journey has continued to evolve through fabric experience, expanding capabilities and a commitment to serving businesses across India.',
        'We look forward to supporting your next fabric requirement with the right variety, dependable sourcing and practical support.'
      ],
      buttonLabel: 'Get in Touch', buttonHref: 'contact.html', image: 'asset-08.jpeg', imageAlt: 'Fabric from the Karan Clothing collection'
    }
  };
  const merge=(base,override)=>{
    if(Array.isArray(base))return Array.isArray(override)?override:base;
    if(base&&typeof base==='object')return Object.fromEntries(Object.keys(base).map(key=>[key,merge(base[key],override&&typeof override==='object'?override[key]:undefined)]));
    return override===undefined?base:override;
  };
  window.KARAN_ABOUT_DEFAULTS=defaults;
  window.KARAN_ABOUT_MERGE=merge;
})();
