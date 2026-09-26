// -----------------------------------------------------------------------------
// A1 SERVICES — central content config
// -----------------------------------------------------------------------------
export const siteConfig = {
  name: 'A1 Services',
  tagline: 'You Call, We Haul',
  logo: '/images/a1-services-logo.png',
  phone: '727-666-4133',
  phoneHref: 'tel:+17276664133',
  email: 'info@a1services.com',
  serviceArea: 'Serving Pinellas County & the Greater Tampa Bay Metro',
  address: '123 Industrial Way, Your City, ST 00000',
  hours: [
    { day: 'Mon – Fri', time: '7:00 AM – 6:00 PM' },
    { day: 'Saturday', time: '8:00 AM – 4:00 PM' },
    { day: 'Sunday', time: 'By appointment' },
  ],
  social: {
    facebook: '#',
    instagram: 'https://instagram.com/a1servicesfl',
    instagramHandle: '@A1SERVICESFL',
    website: 'WWW.A1HAULINGFL.COM',
    websiteHref: 'https://www.a1haulingfl.com',
    google: '#',
  },
} as const;

export const navLinks = [
  { label: 'HOME', href: '/' },
  { label: 'SERVICES', href: '/services' },
  { label: 'EQUIPMENT', href: '/equipment' },
  { label: 'ABOUT US', href: '/about' },
  { label: 'SERVICE AREAS', href: '/service-areas' },
  { label: 'CONTACT', href: '/contact' },
] as const;

export const secondaryLinks = [
  { label: 'GALLERY', href: '/gallery' },
  { label: 'BLOG', href: '/blog' },
] as const;
