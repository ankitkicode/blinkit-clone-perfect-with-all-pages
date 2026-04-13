import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail,
  Phone,
  Clock,
  Truck,
  ShieldCheck,
  BadgePercent,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [openMobileSection, setOpenMobileSection] = React.useState('shop');
  const brand = {
    name: 'BasketNow',
    initials: 'BN',
    supportEmail: 'support@basketnow.com',
    supportPhone: '1800-120-2026',
    tagline: 'Groceries delivered fast with quality you can trust.',
    appCtaTitle: 'Get the BasketNow App',
    appCtaSubtitle: 'Smart grocery shopping, faster delivery, better savings.'
  };

  const footerSections = [
    {
      key: 'shop',
      title: 'Shop',
      links: [
        { name: 'Home', href: '/' },
        { name: 'All Products', href: '/products' },
        { name: 'Categories', href: '/categories' },
        { name: 'Offers', href: '/offers' }
      ]
    },
    {
      key: 'account',
      title: 'My Account',
      links: [
        { name: 'Dashboard', href: '/account' },
        { name: 'My Orders', href: '/account/orders' },
        { name: 'Wishlist', href: '/account/wishlist' },
        { name: 'Cart', href: '/cart' }
      ]
    },
    {
      key: 'explore',
      title: 'Explore',
      links: [
        { name: 'BasketNow Plus', href: '/plus' },
        { name: 'Refer & Earn', href: '/refer' },
        { name: 'Fast Delivery', href: '/products?sort=bestseller' },
        { name: 'Organic Picks', href: '/products?filter=organic' }
      ]
    }
  ];

  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://facebook.com',
      svgPath: 'M22 12.06C22 6.477 17.523 2 12 2S2 6.477 2 12.06c0 5.038 3.657 9.214 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.52 1.492-3.913 3.777-3.913 1.095 0 2.24.196 2.24.196v2.475h-1.262c-1.244 0-1.63.776-1.63 1.572v1.887h2.773l-.443 2.91h-2.33V22c4.78-.726 8.437-4.902 8.437-9.94z'
    },
    {
      name: 'Twitter',
      href: 'https://x.com',
      svgPath: 'M18.244 2H21l-6.013 6.872L22 22h-5.488l-4.3-5.58L7.257 22H4.5l6.429-7.347L2 2h5.627l3.887 5.046L18.244 2z'
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com',
      svgPath: 'M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm8.5 1.75h-8.5A4 4 0 0 0 3.75 7.75v8.5a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-8.5a4 4 0 0 0-4-4zm-4.25 3a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.75a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.625-2.125a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25z'
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com',
      svgPath: 'M4.98 3.5a2.5 2.5 0 1 1 0 5.001A2.5 2.5 0 0 1 4.98 3.5zM3 9h4v12H3V9zm7 0h3.8v1.71h.05c.53-1 1.84-2.06 3.79-2.06 4.06 0 4.81 2.67 4.81 6.14V21h-4v-5.33c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81V21h-4V9z'
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Trust Bar */}
      <div className="border-b border-gray-800 bg-gray-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-gray-300">
              <Truck className="w-4 h-4 text-primary-400" />
              <span>Fast delivery in 10-30 minutes</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <ShieldCheck className="w-4 h-4 text-primary-400" />
              <span>Secure payments and trusted support</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300 sm:justify-end">
              <BadgePercent className="w-4 h-4 text-primary-400" />
              <span>Daily savings with Plus and Offers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 sm:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-[11px] tracking-tight">{brand.initials}</span>
              </div>
              <span className="ml-2 text-xl font-bold">{brand.name}</span>
            </div>
            <p className="text-gray-300 mb-5 max-w-sm text-sm sm:text-base leading-relaxed">
              {brand.tagline}
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <Phone className="w-4 h-4 mr-3 text-primary-400" />
                <span className="text-sm">{brand.supportPhone}</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="w-4 h-4 mr-3 text-primary-400" />
                <span className="text-sm">{brand.supportEmail}</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Clock className="w-4 h-4 mr-3 text-primary-400" />
                <span className="text-sm">24/7 Support</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-3 mt-5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                    <path d={social.svgPath} />
                  </svg>
                </a>
              ))}
            </div>

            {/* Mobile App CTA */}
            <div className="sm:hidden mt-6 rounded-lg border border-gray-800 bg-gray-950 p-4">
              <p className="text-sm font-semibold text-white">{brand.appCtaTitle}</p>
              <p className="text-xs text-gray-400 mt-1">{brand.appCtaSubtitle}</p>
            </div>
          </div>

          {/* Mobile Accordion Links */}
          <div className="sm:hidden col-span-1">
            <div className="space-y-2 border-t border-gray-800 pt-4">
              {footerSections.map((section) => {
                const isOpen = openMobileSection === section.key;
                return (
                  <div key={section.key} className="rounded-lg border border-gray-800 overflow-hidden">
                    <button
                      onClick={() => setOpenMobileSection(isOpen ? '' : section.key)}
                      className="w-full px-3 py-2.5 flex items-center justify-between text-left bg-gray-900"
                    >
                      <span className="text-sm font-semibold text-white">{section.title}</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <ul className="px-3 py-2 space-y-2 bg-gray-950">
                        {section.links.map((link) => (
                          <li key={link.name}>
                            <Link
                              to={link.href}
                              className="text-gray-300 hover:text-white text-sm transition-colors flex items-center"
                            >
                              <ChevronRight className="w-3 h-3 mr-1" />
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Desktop Link Columns */}
          {footerSections.map((section) => (
            <div key={section.key} className="hidden sm:block">
              <h3 className="font-semibold text-white mb-4 tracking-wide">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-white text-sm transition-colors flex items-center"
                    >
                      <ChevronRight className="w-3 h-3 mr-1" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App Download Section */}
        <div className="hidden sm:block mt-12 pt-8 border-t border-gray-800">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-6">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-bold text-white mb-2">
                  {brand.appCtaTitle}
                </h3>
                <p className="text-primary-100">
                  {brand.appCtaSubtitle}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="bg-black text-white px-6 py-3 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="text-sm font-semibold">App Store</div>
                  </div>
                </button>
                <button className="bg-black text-white px-6 py-3 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="text-sm font-semibold">Google Play</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm text-center sm:text-left">
              © {currentYear} {brand.name}. All rights reserved.
            </div>
            <div className="flex items-center flex-wrap justify-center gap-3 sm:gap-6 text-sm">
              <span className="text-gray-400">Payment Methods:</span>
              <div className="flex space-x-2 sm:space-x-3">
                <div className="w-10 h-6 bg-gray-800 border border-gray-700 rounded-md flex items-center justify-center text-[10px] text-gray-300">VISA</div>
                <div className="w-10 h-6 bg-gray-800 border border-gray-700 rounded-md flex items-center justify-center text-[10px] text-gray-300">MC</div>
                <div className="w-10 h-6 bg-gray-800 border border-gray-700 rounded-md flex items-center justify-center text-[10px] text-gray-300">UPI</div>
                <div className="w-10 h-6 bg-gray-800 border border-gray-700 rounded-md flex items-center justify-center text-[10px] text-gray-300">COD</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;