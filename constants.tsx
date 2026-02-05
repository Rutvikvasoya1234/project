
import { Service, BlogPost, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'web-development',
    title: 'Enterprise Web Development',
    description: 'Leading web engineering services focusing on scalability, React architecture, and high-performance backend systems.',
    longDescription: 'Sniffer Group provides world-class web development services. We specialize in building custom web applications that are SEO-optimized, highly secure, and mobile-responsive. Our technical stack includes React, Next.js, Node.js, and cloud-native architectures. We focus on conversion rate optimization (CRO) and user experience (UX) to ensure your web platform is a powerful business tool.',
    icon: 'code',
    category: 'development',
    skills: ['React JS', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS Cloud', 'Next.js', 'Tailwind CSS'],
    features: ['Custom Web Architecture', 'Progressive Web Apps', 'Headless CMS Integration', 'Enterprise Security'],
    pricing: [
      { name: 'Growth', price: '$4,999', features: ['Custom UI/UX', 'SEO Setup', '3 Month Support'] },
      { name: 'Elite', price: '$9,999', features: ['Advanced Backend', 'PWA Support', '6 Month Support', 'Speed Optimization'], recommended: true },
      { name: 'Omni', price: 'Custom', features: ['AI Integration', 'Auto-Scaling', '24/7 Monitoring'] }
    ],
    faqs: [
      { question: 'Why choose Sniffer Group for web development?', answer: 'We blend high-end engineering with marketing psychology to build websites that actually sell.' }
    ],
    developers: [
      { name: 'Marcus Kane', role: 'Full Stack Lead', experience: '10+ Yrs', image: 'https://i.pravatar.cc/150?u=marcus' },
      { name: 'Li Wei', role: 'UX Engineer', experience: '8 Yrs', image: 'https://i.pravatar.cc/150?u=li' }
    ]
  },
  {
    id: 'digital-marketing',
    title: 'Strategic Digital Marketing',
    description: 'Advanced marketing funnels, performance advertising, and ROI-driven brand growth strategies.',
    longDescription: 'Our digital marketing services are designed for aggressive market dominance. We utilize data-driven insights to manage PPC, Social Media Ads, and Content Marketing. By sniffing out trends before they hit the mainstream, we give your brand a competitive edge in the digital ecosystem.',
    icon: 'trending-up',
    category: 'marketing',
    skills: ['Meta Ads', 'Google Ads', 'SEO Content', 'Email Funnels', 'Growth Hacking'],
    features: ['Lead Generation Funnels', 'Brand Authority Building', 'High-ROAS Ad Campaigns', 'Competitor Intelligence'],
    pricing: [
      { name: 'Starter', price: '$1,900/mo', features: ['Social Ads', '2 Campaigns', 'Basic Tracking'] },
      { name: 'Scale', price: '$3,800/mo', features: ['Omni-channel strategy', 'Full Funnel Ads', 'Retention Flow'], recommended: true }
    ],
    faqs: [
      { question: 'How do you measure marketing ROI?', answer: 'We track every dollar with advanced G4A and custom attribution models.' }
    ],
    developers: [
      { name: 'Sarah J.', role: 'Growth Lead', experience: '12 Yrs', image: 'https://i.pravatar.cc/150?u=sarahj' }
    ]
  },
  {
    id: 'seo-optimization',
    title: 'Expert SEO Optimization',
    description: 'Rank higher with technical SEO, backlink strategy, and high-quality keyword research.',
    longDescription: 'SEO is the backbone of organic growth. Sniffer Group provides comprehensive SEO services including Technical SEO, Local SEO, and Global Link Building. We ensure your website ranks for high-intent keywords that drive qualified traffic and sales.',
    icon: 'search',
    category: 'marketing',
    skills: ['Technical Audit', 'Schema Markup', 'Backlink Building', 'Core Web Vitals'],
    features: ['Keyword Dominance', 'Technical Speed Tuning', 'Content Cluster Strategy', 'Local Maps SEO'],
    pricing: [
      { name: 'Local', price: '$999/mo', features: ['Map Rankings', 'Local Citations', '5 Keywords'] },
      { name: 'National', price: '$2,499/mo', features: ['Technical Overhaul', 'PR Backlinks', '25 Keywords'], recommended: true }
    ]
  },
  {
    id: 'app-development',
    title: 'Mobile App Development',
    description: 'Native and Cross-platform mobile solutions for iOS and Android with seamless UX.',
    longDescription: 'Mobile-first is no longer optional. Our app development team builds high-performance mobile applications using React Native and Flutter. We focus on intuitive interfaces and robust backends to keep your users engaged and your business accessible anywhere.',
    icon: 'smartphone',
    category: 'development',
    skills: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
    features: ['Offline Capabilities', 'Real-time Sync', 'Biometric Security', 'Payment Gateway Integration']
  },
  {
    id: 'ui-ux',
    title: 'Premium UI/UX Design',
    description: 'Beautiful, user-centric interfaces designed for modern interactions and conversion.',
    longDescription: 'Design is how it works, not just how it looks. Our UI/UX services involve deep user research, wireframing, and high-fidelity prototyping. We create digital products that are a joy to use and optimized for your business goals.',
    icon: 'palette',
    category: 'solution',
    skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping'],
    features: ['Atomic Design Systems', 'Accessibility Compliance', 'A/B Testing Support', 'Visual Branding']
  }
];

export const NAV_STRUCTURE = {
  about: [
    { label: 'About Company', path: '/about' },
    { label: 'Team', path: '/about/team' },
    { label: 'Career', path: '/about/career' },
    { label: 'Certificates', path: '/about/certificates' },
    { label: 'Customer Reviews', path: '/about/reviews' },
    { label: 'How We Work', path: '/about/how-we-work' },
    { label: 'Why Join Us', path: '/about/why-join-us' },
    { label: 'FAQs', path: '/about/faqs' },
    { label: 'Industries We Serve', path: '/about/industries' }
  ],
  services: [
    { label: 'Technologies', path: '/services/web-development' },
    { label: 'Web Solutions', path: '/services/web-development' },
    { label: 'CMS Platforms', path: '/services/web-development' },
    { label: 'App Development', path: '/services/app-development' },
    { label: 'Custom Engineering', path: '/services/web-development' },
    { label: 'Frontend Tech', path: '/services/web-development' },
    { label: 'Backend Systems', path: '/services/web-development' },
    { label: 'Cyber Security', path: '/services/security' },
    { label: 'APIs', path: '/services/web-development' },
    { label: 'UI/UX', path: '/services/ui-ux' },
    { label: 'Cloud', path: '/services/web-development' }
  ],
  hire: [
    { label: 'Hire App Developers', path: '/hire/app-dev' },
    { label: 'Hire Dedicated Developers', path: '/hire/dedicated' },
    { label: 'Hire CMS Developers', path: '/hire/cms-dev' },
    { label: 'Hire Backend Developers', path: '/hire/backend-dev' },
    { label: 'Hire Frontend Developers', path: '/hire/frontend-dev' },
    { label: 'Hire DevOps Developers', path: '/hire/devops' },
    { label: 'Hire Database Developers', path: '/hire/database' },
    { label: 'Hire Javascript Developers', path: '/hire/js-dev' },
    { label: 'Hire Digital Marketer', path: '/hire/marketer' },
    { label: 'Hire Designer', path: '/hire/designer' }
  ],
  industries: [
    { label: 'Government & Public Sector', path: '/industries/government' },
    { label: 'Media & Entertainment', path: '/industries/media' },
    { label: 'Logistics & Supply Chain', path: '/industries/logistics' },
    { label: 'Travel & Hospitality', path: '/industries/travel' },
    { label: 'Manufacturing', path: '/industries/manufacturing' },
    { label: 'Finance & Banking', path: '/industries/finance' },
    { label: 'Real Estate', path: '/industries/real-estate' },
    { label: 'Education & E-Learning', path: '/industries/education' },
    { label: 'Healthcare', path: '/industries/healthcare' },
    { label: 'Ecommerce & Retail', path: '/industries/ecommerce' }
  ]
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Mastering SEO in 2025: A Deep Dive',
    excerpt: 'How AI and search behavior are shifting the organic landscape.',
    content: 'Full content here...',
    author: 'Chief Sniffer',
    date: 'Jan 24, 2025',
    image: 'https://picsum.photos/seed/seo-tips/800/600',
    tags: ['SEO', 'Marketing']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Robert Stark',
    role: 'CEO',
    company: 'NextGen Global',
    content: 'Sniffer Group delivered an engineering masterpiece. Our organic traffic skyrocketed by 400% in six months.',
    avatar: 'https://i.pravatar.cc/150?u=robert'
  }
];
