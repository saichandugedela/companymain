import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon, BuildingIcon, ChevronDownIcon, BookOpenIcon, PercentIcon, CoinsIcon, FileTextIcon, UsersIcon, GlobeIcon, SearchIcon, CheckIcon, ChevronUpIcon } from 'lucide-react';
import { countries } from '../../constants/countries';
import logo from '../../hoclogo.png';
// Country groups based on complexity
const COUNTRY_GROUPS = {
  FAST: ['netherlands', 'ireland', 'estonia', 'lithuania', 'latvia'],
  MEDIUM: ['germany', 'france', 'spain', 'italy', 'belgium', 'luxembourg'],
  COMPLEX: ['austria', 'poland', 'hungary', 'greece', 'romania', 'bulgaria']
};
// Popular countries to display in the selector
const popularCountries = ['netherlands', 'germany', 'france', 'spain', 'ireland'];
// Get country flag emoji
const getCountryFlag = countryCode => {
  const flagEmojis = {
    netherlands: '🇳🇱',
    germany: '🇩🇪',
    france: '🇫🇷',
    spain: '🇪🇸',
    ireland: '🇮🇪',
    belgium: '🇧🇪',
    italy: '🇮🇹',
    luxembourg: '🇱🇺',
    austria: '🇦🇹',
    poland: '🇵🇱',
    hungary: '🇭🇺',
    greece: '🇬🇷',
    romania: '🇷🇴',
    bulgaria: '🇧🇬',
    estonia: '🇪🇪',
    lithuania: '🇱🇹',
    latvia: '🇱🇻'
  };
  return flagEmojis[countryCode] || '🇪🇺';
};
// Function to determine country complexity group
const getCountryComplexityGroup = countryCode => {
  if (COUNTRY_GROUPS.FAST.includes(countryCode)) return 'Fast';
  if (COUNTRY_GROUPS.MEDIUM.includes(countryCode)) return 'Medium';
  if (COUNTRY_GROUPS.COMPLEX.includes(countryCode)) return 'Complex';
  return 'Medium';
};
export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState('netherlands');
  const [showCountrySelector, setShowCountrySelector] = useState(false);
  const [countrySearchQuery, setCountrySearchQuery] = useState('');
  const location = useLocation();
  const toggleDropdown = (dropdown: string) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };
  // Handle country change
  const handleCountryChange = country => {
    setSelectedCountry(country);
    setShowCountrySelector(false);
    // Save country preference to localStorage
    localStorage.setItem('preferredCountry', country);
  };
  // Load selected country from localStorage on initial load
  useEffect(() => {
    const savedCountry = localStorage.getItem('preferredCountry');
    if (savedCountry && countries[savedCountry]) {
      setSelectedCountry(savedCountry);
    }
  }, []);
  // Filter countries based on search query
  const filteredCountries = Object.keys(countries).filter(code => countries[code].toLowerCase().includes(countrySearchQuery.toLowerCase()));
  // Service dropdown items
  const serviceItems = [{
    name: 'Company Formation',
    description: 'Register your business in the Netherlands',
    href: '/services/company-formation'
  }, {
    name: 'Company Essentials',
    description: 'Essential services for EU business setup',
    href: '/services/company-essentials'
  }, {
    name: 'Mailbox',
    description: 'Get a prestigious Dutch business address',
    href: '/services/mailbox'
  }, {
    name: 'Accounting',
    description: 'Financial management for your business',
    href: '/services/accounting'
  }, {
    name: 'Tax Filing',
    description: 'Stay compliant with Dutch tax regulations',
    href: '/services/tax-filing'
  }, {
    name: 'Corporate Secretary',
    description: 'Maintain legal compliance for your entity',
    href: '/services/corporate-secretary'
  }, {
    name: 'Legal',
    description: 'Expert legal support for your business',
    href: '/services/legal'
  }, {
    name: 'Marketing Services',
    description: 'AI-powered marketing solutions for global reach',
    href: '/services/marketing'
  }];
  // Resources dropdown items
  const resourceItems = [{
    name: 'Tutorials',
    description: `Learning resources for ${countries[selectedCountry]}`,
    href: '#',
    isTutorials: true,
    onClick: (e) => {
      e.preventDefault();
      toggleDropdown('tutorials');
    }
  }, {
    name: 'Knowledge Base',
    description: 'Guides and articles for business owners',
    href: '/resources/knowledge-base'
  }, {
    name: 'Blog',
    description: 'Latest news and business insights',
    href: '/resources/blog'
  }, {
    name: 'FAQ',
    description: 'Answers to common questions',
    href: '/resources/faq'
  }, {
    name: 'Case Studies',
    description: 'Success stories from our clients',
    href: '/resources/case-studies'
  }];
  return  <header className="bg-[#0F0B1F]/80 backdrop-blur-md border-b border-[#2D2755] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img src={logo} alt="Logo" className="h-17 w-20" />
              
            </Link>
          </div>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {/* eBranch - First Button */}
            <Link to="/ebranch" className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              location.pathname === '/ebranch' ? 'bg-[#EA3A70]/10 text-[#EA3A70]' : 'text-white hover:bg-[#1B1537] hover:text-white'
            }`}>
              eBranch
            </Link>

            {/* Services - Second Button */}
            <div className="relative">
              <button onClick={() => toggleDropdown('services')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${
                location.pathname.startsWith('/services') ? 'bg-[#EA3A70]/10 text-[#EA3A70]' : 'text-white hover:bg-[#1B1537] hover:text-white'
              }`}>
                Services
                <ChevronDownIcon className="h-4 w-4 ml-1" />
              </button>
              {openDropdown === 'services' && (
                <div className="absolute top-full left-0 mt-1 w-72 bg-[#1B1537] rounded-lg shadow-lg shadow-black/20 border border-[#2D2755] py-2 z-20">
                  {serviceItems.map(item => (
                    <Link key={item.name} to={item.href} className="block px-4 py-3 text-sm hover:bg-[#2D2755]/30 hover:text-[#EA3A70] transition-colors" onClick={() => setOpenDropdown(null)}>
                      <div className="font-medium text-white">{item.name}</div>
                      <div className="text-xs text-gray-400">{item.description}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Company - Third Button */}
            <div className="relative">
              <button onClick={() => toggleDropdown('company')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${
                location.pathname === '/about-us' ? 'bg-[#EA3A70]/10 text-[#EA3A70]' : 'text-white hover:bg-[#1B1537] hover:text-white'
              }`}>
                Company
                <ChevronDownIcon className="h-4 w-4 ml-1" />
              </button>
              {openDropdown === 'company' && (
                <div className="absolute top-full left-0 mt-1 w-72 bg-[#1B1537] rounded-lg shadow-lg shadow-black/20 border border-[#2D2755] py-2 z-20">
                  <Link 
                    to="/about-us" 
                    className="block px-4 py-3 text-sm hover:bg-[#2D2755]/30 hover:text-[#EA3A70] transition-colors" 
                    onClick={() => setOpenDropdown(null)}
                  >
                    <div className="font-medium text-white">About Us</div>
                    <div className="text-xs text-gray-400">Learn more about our company</div>
                  </Link>
                  <Link 
                    to="/contact" 
                    className="block px-4 py-3 text-sm hover:bg-[#2D2755]/30 hover:text-[#EA3A70] transition-colors" 
                    onClick={() => setOpenDropdown(null)}
                  >
                    <div className="font-medium text-white">Contact Us</div>
                    <div className="text-xs text-gray-400">Get in touch with our team</div>
                  </Link>
                </div>
              )}
            </div>

            {/* Pricing - Fourth Button */}
            <Link to="/pricing" className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              location.pathname === '/pricing' ? 'bg-[#EA3A70]/10 text-[#EA3A70]' : 'text-white hover:bg-[#1B1537] hover:text-white'
            }`}>
              Pricing
            </Link>

            {/* Resources Dropdown - with Tools added */}
            <div className="relative">
              <button onClick={() => toggleDropdown('resources')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${
                location.pathname.startsWith('/resources') ? 'bg-[#EA3A70]/10 text-[#EA3A70]' : 'text-white hover:bg-[#1B1537] hover:text-white'
              }`}>
                Resources
                <ChevronDownIcon className="h-4 w-4 ml-1" />
              </button>
              {openDropdown === 'resources' && (
                <div className="absolute top-full right-0 mt-1 w-72 bg-[#1B1537] rounded-lg shadow-lg shadow-black/20 border border-[#2D2755] py-2 z-20">
                  <Link to="/tools" className="block px-4 py-3 text-sm hover:bg-[#2D2755]/30 hover:text-[#EA3A70] transition-colors" onClick={() => setOpenDropdown(null)}>
                    <div className="font-medium text-white">Tools</div>
                    <div className="text-xs text-gray-400">Useful business tools and calculators</div>
                  </Link>
                  {resourceItems.map(item => (
                    <button 
                      key={item.name} 
                      onClick={(e) => {
                        if (item.isTutorials) {
                          e.preventDefault();
                          setOpenDropdown('tutorials');
                          setShowCountrySelector(true);
                        } else {
                          setOpenDropdown(null);
                        }
                      }}
                      className="w-full block px-4 py-3 text-sm hover:bg-[#2D2755]/30 hover:text-[#EA3A70] transition-colors text-left"
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-medium text-white">{item.name}</div>
                        {item.isTutorials && (
                          <div className="flex items-center bg-[#2D2755]/50 rounded-full px-2 py-0.5 text-xs">
                            <span className="mr-1" aria-hidden="true">
                              {getCountryFlag(selectedCountry)}
                            </span>
                            <span className="uppercase">
                              {selectedCountry.substring(0, 2)}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="text-xs text-gray-400">
                        {item.description}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Solutions - New Dropdown */}
            <div className="relative">
              <button onClick={() => toggleDropdown('solutions')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${
                location.pathname.startsWith('/solutions') ? 'bg-[#EA3A70]/10 text-[#EA3A70]' : 'text-white hover:bg-[#1B1537] hover:text-white'
              }`}>
                Solutions
                <ChevronDownIcon className="h-4 w-4 ml-1" />
              </button>
              {openDropdown === 'solutions' && (
                <div className="absolute top-full left-0 mt-1 w-72 bg-[#1B1537] rounded-lg shadow-lg shadow-black/20 border border-[#2D2755] py-2 z-20">
                  {/* Add solution items here */}
                </div>
              )}
            </div>
          </nav>
          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <a 
              href="https://clientdashboard-hoc.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#EA3A70] hover:bg-[#EA3A70]/90 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-md shadow-[#EA3A70]/20"
            >
              Start For Free
            </a>
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-[#1B1537] focus:outline-none" aria-expanded={isMenuOpen}>
              <span className="sr-only">
                {isMenuOpen ? 'Close menu' : 'Open menu'}
              </span>
              {isMenuOpen ? <XIcon className="block h-6 w-6" /> : <MenuIcon className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#1B1537] border-t border-[#2D2755]">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {/* eBranch - First Button */}
            <Link 
              to="/ebranch" 
              className={`block px-3 py-2 rounded-lg font-medium ${
                location.pathname === '/ebranch' ? 'bg-[#EA3A70]/10 text-[#EA3A70]' : 'text-white hover:bg-[#2D2755]/30'
              }`} 
              onClick={() => setIsMenuOpen(false)}
            >
              eBranch
            </Link>

            {/* Services - Second Button */}
            <div className="space-y-1">
              <button 
                onClick={() => toggleDropdown('mobile-services')} 
                className={`flex justify-between items-center w-full px-3 py-2 rounded-lg font-medium ${
                  location.pathname.startsWith('/services') ? 'bg-[#EA3A70]/10 text-[#EA3A70]' : 'text-white hover:bg-[#2D2755]/30'
                }`}
              >
                Services
                <ChevronDownIcon className="h-4 w-4" />
              </button>
              {openDropdown === 'mobile-services' && (
                <div className="pl-4 space-y-1 border-l border-[#2D2755] ml-3">
                  {serviceItems.map(item => (
                    <Link 
                      key={item.name} 
                      to={item.href} 
                      className="block px-3 py-2 rounded-lg text-sm text-white hover:bg-[#2D2755]/30" 
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="font-medium text-white">{item.name}</div>
                      <div className="text-xs text-gray-400">{item.description}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Company - Third Button */}
            <div className="space-y-1">
              <button 
                onClick={() => toggleDropdown('mobile-company')} 
                className={`flex justify-between items-center w-full px-3 py-2 rounded-lg font-medium ${
                  location.pathname === '/about-us' ? 'bg-[#EA3A70]/10 text-[#EA3A70]' : 'text-white hover:bg-[#2D2755]/30'
                }`}
              >
                Company
                <ChevronDownIcon className="h-4 w-4" />
              </button>
              {openDropdown === 'mobile-company' && (
                <div className="pl-4 space-y-1 border-l border-[#2D2755] ml-3">
                  <Link 
                    to="/about-us" 
                    className="block px-3 py-2 rounded-lg text-sm text-white hover:bg-[#2D2755]/30" 
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="font-medium text-white">About Us</div>
                    <div className="text-xs text-gray-400">Learn more about our company</div>
                  </Link>
                  <Link 
                    to="/contact" 
                    className="block px-3 py-2 rounded-lg text-sm text-white hover:bg-[#2D2755]/30" 
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="font-medium text-white">Contact Us</div>
                    <div className="text-xs text-gray-400">Get in touch with our team</div>
                  </Link>
                </div>
              )}
            </div>

            {/* Pricing - Fourth Button */}
            <Link 
              to="/pricing" 
              className={`block px-3 py-2 rounded-lg font-medium ${
                location.pathname === '/pricing' ? 'bg-[#EA3A70]/10 text-[#EA3A70]' : 'text-white hover:bg-[#2D2755]/30'
              }`} 
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>

            {/* Resources Button */}
            <div className="space-y-1">
              <button 
                onClick={() => toggleDropdown('mobile-resources')} 
                className={`flex justify-between items-center w-full px-3 py-2 rounded-lg font-medium ${
                  location.pathname.startsWith('/resources') ? 'bg-[#EA3A70]/10 text-[#EA3A70]' : 'text-white hover:bg-[#2D2755]/30'
                }`}
              >
                Resources
                <ChevronDownIcon className="h-4 w-4" />
              </button>
              {openDropdown === 'mobile-resources' && (
                <div className="pl-4 space-y-1 border-l border-[#2D2755] ml-3">
                  <Link 
                    to="/tools" 
                    className="block px-3 py-2 rounded-lg text-sm text-white hover:bg-[#2D2755]/30" 
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="font-medium text-white">Tools</div>
                    <div className="text-xs text-gray-400">Useful business tools and calculators</div>
                  </Link>
                  {resourceItems.map(item => (
                    <button 
                      key={item.name} 
                      onClick={(e) => {
                        if (item.isTutorials) {
                          e.preventDefault();
                          setOpenDropdown('tutorials');
                          setShowCountrySelector(true);
                        } else {
                          setIsMenuOpen(false);
                        }
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm text-white hover:bg-[#2D2755]/30"
                    >
                      <div className="font-medium text-white">{item.name}</div>
                      <div className="text-xs text-gray-400">{item.description}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CTA Button */}
            <div className="pt-4 pb-2 border-t border-[#2D2755]">
              <a 
                href="https://clientdashboard-hoc.vercel.app/"
                target="_blank"
                rel="noopener noreferrer" 
                className="block px-3 py-2 mt-2 text-center bg-[#EA3A70] hover:bg-[#EA3A70]/90 text-white rounded-lg shadow-sm shadow-[#EA3A70]/20" 
                onClick={() => setIsMenuOpen(false)}
              >
                Start For Free
              </a>
            </div>
          </div>
        </div>
      )}
      {/* Country Selector Modal */}
      {showCountrySelector && <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#1B1537] rounded-xl border border-[#2D2755] max-w-md w-full max-h-[90vh] overflow-hidden animate-fadeIn">
            <div className="p-6 border-b border-[#2D2755] flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Select Country</h3>
              <button onClick={() => setShowCountrySelector(false)} className="p-2 rounded-full hover:bg-[#2D2755]/50 transition-colors">
                <XIcon className="h-5 w-5 text-white" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-indigo-200 mb-4">
                Select your country of interest to see tailored content across
                our site
              </p>
              {/* Search Box */}
              <div className="relative mb-4">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-indigo-400" />
                <input type="text" placeholder="Search countries..." value={countrySearchQuery} onChange={e => setCountrySearchQuery(e.target.value)} className="w-full bg-[#0F0B1F] border border-[#2D2755] rounded-lg pl-10 pr-4 py-2 text-white placeholder-indigo-400 focus:outline-none focus:border-[#EA3A70]/50" />
              </div>
              {/* Popular Countries */}
              <div className="mb-6">
                <h4 className="text-xs font-medium text-indigo-400 mb-2 uppercase">
                  Popular Countries
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {popularCountries.map(countryCode => <button key={countryCode} onClick={() => handleCountryChange(countryCode)} className={`flex items-center justify-between p-2 rounded-md transition-colors ${selectedCountry === countryCode ? 'bg-[#EA3A70]/20 border border-[#EA3A70]/30' : 'hover:bg-[#2D2755]/50 border border-transparent'}`}>
                      <div className="flex items-center">
                        <span className="text-xl mr-2" aria-hidden="true">
                          {getCountryFlag(countryCode)}
                        </span>
                        <span className="text-white">
                          {countries[countryCode]}
                        </span>
                      </div>
                      {selectedCountry === countryCode && <CheckIcon className="h-4 w-4 text-[#EA3A70]" />}
                    </button>)}
                </div>
              </div>
              {/* Other EU Countries */}
              <div>
                <h4 className="text-xs font-medium text-indigo-400 mb-2 uppercase">
                  {countrySearchQuery ? 'Search Results' : 'All EU Countries'}
                </h4>
                <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-indigo-700 scrollbar-track-indigo-900">
                  {filteredCountries.filter(code => !popularCountries.includes(code) || countrySearchQuery).map(countryCode => <button key={countryCode} onClick={() => handleCountryChange(countryCode)} className={`flex items-center justify-between p-2 rounded-md transition-colors ${selectedCountry === countryCode ? 'bg-[#EA3A70]/20 border border-[#EA3A70]/30' : 'hover:bg-[#2D2755]/50 border border-transparent'}`}>
                        <div className="flex items-center">
                          <span className="text-xl mr-2" aria-hidden="true">
                            {getCountryFlag(countryCode)}
                          </span>
                          <span className="text-white">
                            {countries[countryCode]}
                          </span>
                        </div>
                        {selectedCountry === countryCode && <CheckIcon className="h-4 w-4 text-[#EA3A70]" />}
                      </button>)}
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-[#2D2755] bg-[#0F0B1F]/50">
              <div className="flex justify-between items-center">
                <p className="text-xs text-indigo-300">
                  Your selection will be remembered across the site
                </p>
                <button onClick={() => setShowCountrySelector(false)} className="px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors text-sm font-medium">
                  Confirm Selection
                </button>
              </div>
            </div>
          </div>
        </div>}
    </header>;
}