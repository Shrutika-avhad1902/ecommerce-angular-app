import type {
  FooterContactDetail,
  FooterCtaBanner,
  FooterFeatureCard,
  FooterLinkGroup,
  FooterSocialLink,
} from './footer.component';

/* â”€â”€ Shared across all variants â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

export const FOOTER_SOCIAL_LINKS: FooterSocialLink[] = [
  { label: 'Facebook',  href: '#', icon: 'facebook'  },
  { label: 'Instagram', href: '#', icon: 'instagram' },
  { label: 'Twitter',   href: '#', icon: 'twitter'   },
];

export const FOOTER_LEGAL_TEXT = 'Made With Love By Figmaland All Right Reserved';

/* â”€â”€ four-col (variant 1) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

export const FOOTER_CONTACT_TITLE = 'Get In Touch';

export const FOOTER_CONTACT_LINES = [
  'the quick fox jumps over the',
  'lazy dog',
];

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: 'Company info',
    links: [
      { label: 'About Us',      href: '#' },
      { label: 'Carrier',       href: '#' },
      { label: 'We are hiring', href: '#' },
      { label: 'Blog',          href: '#' },
    ],
  },
  {
    title: 'Features',
    links: [
      { label: 'Business Marketing', href: '#' },
      { label: 'User Analytic',      href: '#' },
      { label: 'Live Chat',          href: '#' },
      { label: 'Unlimited Support',  href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'IOS & Android', href: '#' },
      { label: 'Watch a Demo',  href: '#' },
      { label: 'Customers',     href: '#' },
      { label: 'API',           href: '#' },
    ],
  },
];

/* â”€â”€ Shared: 4-group nav used in contact-cta / feature-cards / newsletter */

export const FOOTER_EXTENDED_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: 'Company Info',
    links: [
      { label: 'About Us',      href: '#' },
      { label: 'Carrier',       href: '#' },
      { label: 'We are hiring', href: '#' },
      { label: 'Blog',          href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'About Us',      href: '#' },
      { label: 'Carrier',       href: '#' },
      { label: 'We are hiring', href: '#' },
      { label: 'Blog',          href: '#' },
    ],
  },
  {
    title: 'Features',
    links: [
      { label: 'Business Marketing', href: '#' },
      { label: 'User Analytic',      href: '#' },
      { label: 'Live Chat',          href: '#' },
      { label: 'Unlimited Support',  href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'IOS & Android', href: '#' },
      { label: 'Watch a Demo',  href: '#' },
      { label: 'Customers',     href: '#' },
      { label: 'API',           href: '#' },
    ],
  },
];

/* â”€â”€ Shared: contact details used in contact-cta / feature-cards â”€â”€â”€â”€â”€â”€â”€â”€ */

export const FOOTER_CONTACT_DETAILS: FooterContactDetail[] = [
  { icon: 'phone', text: '(480) 555-0103' },
  { icon: 'map',   text: '4517 Washington Ave. Manchester, Kentucky 39495' },
  { icon: 'email', text: 'debra.holt@example.com' },
];

/* â”€â”€ Shared: CTA banner used in contact-cta (top) / feature-cards (bottom) */

export const FOOTER_CTA_BANNER: FooterCtaBanner = {
  headline:   'Consulting Agency For Your Business',
  subline:    'the quick fox jumps over the lazy dog',
  buttonText: 'Contact Us',
  buttonHref: '#',
};

/* â”€â”€ three-col (variant 4) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

export const FOOTER_THREE_COL_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: 'Company info',
    links: [
      { label: 'About Us',      href: '#' },
      { label: 'Carrier',       href: '#' },
      { label: 'We are hiring', href: '#' },
      { label: 'Blog',          href: '#' },
    ],
  },
  {
    title: 'Features',
    links: [
      { label: 'Business Marketing', href: '#' },
      { label: 'User Analytic',      href: '#' },
      { label: 'Live Chat',          href: '#' },
      { label: 'Unlimited Support',  href: '#' },
    ],
  },
];

/* â”€â”€ feature-cards (variant 3) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

export const FOOTER_FEATURE_CARDS: FooterFeatureCard[] = [
  { title: 'Easy to use',    description: 'Things on a very small scale that you have any direct control over.' },
  { title: 'Easy to use',    description: 'Things on a very small scale that you have any direct control over.' },
  { title: 'Easy to use',    description: 'Things on a very small scale that you have any direct control over.' },
  { title: 'Easy to use',    description: 'Things on a very small scale that you have any direct control over.' },
];

/* â”€â”€ newsletter (variant 6) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

export const FOOTER_BRAND_NAME = 'BrandName';
export const FOOTER_SUBSCRIBE_HELPER = 'Lorem ipsum dolor amet';
