import React, { useState } from 'react';
import { RocketIcon, SparklesIcon, ZapIcon, BrainIcon, FileTextIcon, BarChart2Icon, GlobeIcon, ShieldIcon, CreditCardIcon, LightbulbIcon, TrendingUpIcon, ReceiptIcon, BookOpenIcon, ArrowRightIcon, CheckCircleIcon, StarIcon, EyeIcon, PlayIcon, CalendarIcon, DollarSignIcon, HeartIcon, ThumbsUpIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Discover() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeTab, setActiveTab] = useState('all');
  const productUpdates = [{
    id: 1,
    title: 'AI-Powered Document Analysis',
    description: 'Our advanced AI can now analyze complex legal and financial documents in seconds, extracting key information and flagging important clauses automatically.',
    image: 'https://images.unsplash.com/photo-1633613286991-611fe299c4be?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Artificial Intelligence',
    icon: <BrainIcon className="h-6 w-6" />,
    stats: [{
      label: 'Time saved',
      value: '87%'
    }, {
      label: 'Accuracy',
      value: '99.2%'
    }],
    demoLink: '/demo/document-analysis',
    badgeText: 'New'
  }, {
    id: 2,
    title: 'Self-Serve VAT Return Filing',
    description: 'Complete your VAT returns in minutes with our AI-guided interface. The system analyzes your transactions and prepares your return with minimal input required.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Tax Automation',
    icon: <ReceiptIcon className="h-6 w-6" />,
    stats: [{
      label: 'Filing time',
      value: '5 min'
    }, {
      label: 'User satisfaction',
      value: '4.9/5'
    }],
    demoLink: '/demo/vat-filing',
    badgeText: 'Popular'
  }, {
    id: 3,
    title: 'AI Financial Statement Generator',
    description: 'Transform your financial data into professionally formatted financial statements with a single click. Our AI handles the complex accounting logic for you.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Financial Automation',
    icon: <BarChart2Icon className="h-6 w-6" />,
    stats: [{
      label: 'Preparation time',
      value: '2 min'
    }, {
      label: 'Compliance rate',
      value: '100%'
    }],
    demoLink: '/demo/financial-statements',
    badgeText: 'Trending'
  }, {
    id: 4,
    title: 'Branch Registration Wizard',
    description: 'Register a Dutch branch of your foreign company without expensive legal fees. Our step-by-step wizard handles all the complex paperwork and filings.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Business Formation',
    icon: <GlobeIcon className="h-6 w-6" />,
    stats: [{
      label: 'Cost savings',
      value: '€2,500+'
    }, {
      label: 'Completion time',
      value: '48 hrs'
    }],
    demoLink: '/demo/branch-registration',
    badgeText: 'Cost-Effective'
  }, {
    id: 5,
    title: 'AI Tax Objection Generator',
    description: 'Received an incorrect tax assessment? Our AI can generate a legally sound objection letter in minutes based on your specific situation.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Legal Automation',
    icon: <ShieldIcon className="h-6 w-6" />,
    stats: [{
      label: 'Success rate',
      value: '92%'
    }, {
      label: 'Average refund',
      value: '€3,200'
    }],
    demoLink: '/demo/tax-objection',
    badgeText: 'Money Saver'
  }, {
    id: 6,
    title: 'Legal Document Generator',
    description: 'Create legally binding contracts, NDAs, terms of service, and more without a lawyer. Our AI ensures compliance with Dutch and EU regulations.',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Legal Automation',
    icon: <FileTextIcon className="h-6 w-6" />,
    stats: [{
      label: 'Documents available',
      value: '50+'
    }, {
      label: 'Time to generate',
      value: '3 min'
    }],
    demoLink: '/demo/legal-documents',
    badgeText: 'Essential'
  }];
  const roadmapItems = [{
    id: 1,
    title: 'House of Companies Payment Cards',
    description: 'Virtual and physical payment cards linked directly to your business account with real-time expense tracking and categorization.',
    timeline: 'Q2 2024',
    icon: <CreditCardIcon className="h-6 w-6" />,
    category: 'Financial Services',
    progress: 80
  }, {
    id: 2,
    title: 'Instant IBAN Issuance',
    description: 'Get a dedicated Dutch IBAN for your business instantly upon registration, with full SEPA integration and multi-currency support.',
    timeline: 'Q3 2024',
    icon: <DollarSignIcon className="h-6 w-6" />,
    category: 'Banking',
    progress: 65
  }, {
    id: 3,
    title: 'Crypto Tax Reporting',
    description: 'Automated tax reporting for crypto assets and transactions, ensuring compliance with the latest Dutch and EU regulations.',
    timeline: 'Q3 2024',
    icon: <TrendingUpIcon className="h-6 w-6" />,
    category: 'Crypto',
    progress: 50
  }, {
    id: 4,
    title: 'AI Business Advisor',
    description: 'Personalized business insights and recommendations based on your financial data, market trends, and regulatory changes.',
    timeline: 'Q4 2024',
    icon: <LightbulbIcon className="h-6 w-6" />,
    category: 'Artificial Intelligence',
    progress: 35
  }];
  const testimonials = [{
    id: 1,
    quote: 'We saved over €15,000 in legal and accounting fees in our first year using House of Companies for our crypto fund setup.',
    author: 'Alex Chen',
    position: 'Founder, Quantum Capital',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 5
  }, {
    id: 2,
    quote: "The AI document analysis saved us countless hours reviewing contracts. It's like having a legal team on standby 24/7.",
    author: 'Sarah Johnson',
    position: 'Operations Director, TechGrowth BV',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5
  }, {
    id: 3,
    quote: 'Setting up our Dutch branch for our Amazon business was surprisingly easy. The registration wizard handled everything.',
    author: 'Michael Torres',
    position: 'CEO, Global Retail Solutions',
    image: 'https://randomuser.me/api/portraits/men/67.jpg',
    rating: 4
  }];
  const caseStudies = [{
    id: 1,
    title: 'How QuantumPay Saved €25,000 in Setup Costs',
    description: 'Learn how this fintech startup used our platform to establish their Dutch entity and regulatory compliance without traditional consultants.',
    category: 'Fintech',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  }, {
    id: 2,
    title: 'Amazon Seller Expands to EU Market in 72 Hours',
    description: 'See how an e-commerce business quickly established EU operations through our platform, enabling them to scale across Europe.',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
  }];
  const renderFeatureShowcase = () => {
    const feature = productUpdates[activeFeature];
    return <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-900 to-[#1E1B3F] border border-indigo-500/30 shadow-xl">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1639322537504-6427a16b0a28?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="relative grid md:grid-cols-2 gap-6 p-6">
          <div className="space-y-6">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300">
              {feature.icon}
              <span className="ml-2">{feature.category}</span>
            </div>
            <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
            <p className="text-indigo-200/80">{feature.description}</p>
            <div className="grid grid-cols-2 gap-4">
              {feature.stats.map((stat, index) => <div key={index} className="bg-indigo-900/50 rounded-lg p-3 border border-indigo-500/20">
                  <p className="text-indigo-300 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>)}
            </div>
            <div className="pt-4">
              <Link to={feature.demoLink} className="inline-flex items-center px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors">
                <PlayIcon className="h-4 w-4 mr-2" />
                Watch Demo
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg border border-indigo-500/30 bg-black/20 backdrop-blur-sm">
              <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="p-3 bg-[#EA3A70] rounded-full shadow-lg hover:bg-[#EA3A70]/90 transition-transform hover:scale-110">
                  <PlayIcon className="h-6 w-6 text-white" />
                </button>
              </div>
            </div>
            <div className="flex space-x-2 mt-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-indigo-700 scrollbar-track-indigo-900">
              {productUpdates.map((item, index) => <button key={index} onClick={() => setActiveFeature(index)} className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${activeFeature === index ? 'border-[#EA3A70] scale-105 shadow-lg' : 'border-indigo-500/30 opacity-60'}`}>
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </button>)}
            </div>
          </div>
        </div>
      </div>;
  };
  return <div className="min-h-screen bg-[#0A0826] text-white">
      <div className="relative overflow-hidden bg-gradient-to-b from-[#1E1B3F] to-[#0A0826]">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1639322537504-6427a16b0a28?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0826] via-transparent to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-200">
                Discover the Future of Business Administration
              </h1>
              <p className="text-xl text-indigo-200/80 mb-8">
                Explore our innovative AI-powered solutions that are
                transforming how businesses handle compliance, finance, and
                legal matters.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors flex items-center">
                  <SparklesIcon className="h-5 w-5 mr-2" />
                  Explore Features
                </button>
                <button className="px-6 py-3 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2" />
                  Book a Demo
                </button>
              </div>
            </div>
            {/* Welcome Video Section */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-indigo-500/30 bg-indigo-900/20 backdrop-blur-sm">
              <div className="aspect-video w-full">
                <iframe className="absolute inset-0 w-full h-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Welcome to House of Companies Portal" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0A0826] to-transparent py-4 px-6">
                <p className="text-white text-sm font-medium">
                  Watch our welcome video to learn how our portal can transform
                  your business operations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center">
              <RocketIcon className="h-7 w-7 text-[#EA3A70] mr-3" />
              Latest Product Updates
            </h2>
            <p className="text-indigo-300 mt-2">
              Cutting-edge features that save you time and money
            </p>
          </div>
          <div className="flex space-x-2">
            <button onClick={() => setActiveTab('all')} className={`px-4 py-2 rounded-lg text-sm ${activeTab === 'all' ? 'bg-indigo-800/80 text-white' : 'bg-indigo-900/30 text-indigo-300 hover:bg-indigo-800/50'}`}>
              All
            </button>
            <button onClick={() => setActiveTab('ai')} className={`px-4 py-2 rounded-lg text-sm ${activeTab === 'ai' ? 'bg-indigo-800/80 text-white' : 'bg-indigo-900/30 text-indigo-300 hover:bg-indigo-800/50'}`}>
              AI Tools
            </button>
            <button onClick={() => setActiveTab('legal')} className={`px-4 py-2 rounded-lg text-sm ${activeTab === 'legal' ? 'bg-indigo-800/80 text-white' : 'bg-indigo-900/30 text-indigo-300 hover:bg-indigo-800/50'}`}>
              Legal
            </button>
          </div>
        </div>
        {renderFeatureShowcase()}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {productUpdates.map((update, index) => <div key={index} className="group bg-[#1E1B3F] rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all hover:shadow-lg hover:shadow-[#EA3A70]/5 relative overflow-hidden">
              {update.badgeText && <div className="absolute top-4 right-4 bg-[#EA3A70] text-white text-xs font-bold px-2 py-1 rounded-full">
                  {update.badgeText}
                </div>}
              <div className="text-[#EA3A70] mb-4">{update.icon}</div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-900/50 text-indigo-300 mb-3">
                {update.category}
              </span>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#EA3A70] transition-colors">
                {update.title}
              </h3>
              <p className="text-indigo-200/70 text-sm mb-4 line-clamp-2">
                {update.description}
              </p>
              <div className="flex justify-between items-center mt-auto pt-2">
                <div className="flex items-center text-indigo-300 text-sm">
                  <EyeIcon className="h-4 w-4 mr-1" />
                  <span>Learn more</span>
                </div>
                <button onClick={() => setActiveFeature(index)} className="p-2 rounded-full bg-indigo-800/50 text-white hover:bg-[#EA3A70] transition-colors">
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>)}
        </div>
      </div>
      <div className="bg-gradient-to-b from-[#0A0826] to-[#1E1B3F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white flex items-center justify-center">
              <ZapIcon className="h-7 w-7 text-[#EA3A70] mr-3" />
              Product Roadmap
            </h2>
            <p className="text-indigo-300 mt-2 max-w-2xl mx-auto">
              Exciting new features coming soon to the House of Companies
              platform
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roadmapItems.map((item, index) => <div key={index} className="bg-[#1E1B3F]/70 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500/30 to-indigo-500/10">
                  <div className="h-full bg-gradient-to-r from-[#EA3A70] to-indigo-500" style={{
                width: `${item.progress}%`
              }}></div>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-lg bg-indigo-900/50 text-[#EA3A70] border border-indigo-500/30">
                    {item.icon}
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-900/50 text-indigo-300 border border-indigo-500/30">
                    {item.timeline}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#EA3A70] transition-colors">
                  {item.title}
                </h3>
                <p className="text-indigo-200/70 text-sm">{item.description}</p>
                <div className="mt-4 pt-4 border-t border-indigo-500/20">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-indigo-300">
                      Development progress
                    </span>
                    <span className="text-xs font-medium text-white">
                      {item.progress}%
                    </span>
                  </div>
                </div>
              </div>)}
          </div>
          <div className="mt-12 text-center">
            <button className="px-6 py-3 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors inline-flex items-center">
              <CalendarIcon className="h-5 w-5 mr-2" />
              View Full Roadmap
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white flex items-center justify-center">
            <HeartIcon className="h-7 w-7 text-[#EA3A70] mr-3" />
            What Our Clients Say
          </h2>
          <p className="text-indigo-300 mt-2 max-w-2xl mx-auto">
            Real experiences from businesses using our platform
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => <div key={index} className="bg-gradient-to-br from-indigo-900/50 to-[#1E1B3F]/70 rounded-xl p-6 border border-indigo-500/30 relative">
              <div className="absolute top-6 right-6 flex">
                {[...Array(testimonial.rating)].map((_, i) => <StarIcon key={i} className="h-4 w-4 text-[#EA3A70]" />)}
              </div>
              <div className="flex items-center mb-6">
                <img src={testimonial.image} alt={testimonial.author} className="h-12 w-12 rounded-full border-2 border-indigo-500/30" />
                <div className="ml-4">
                  <h4 className="text-white font-medium">
                    {testimonial.author}
                  </h4>
                  <p className="text-indigo-300 text-sm">
                    {testimonial.position}
                  </p>
                </div>
              </div>
              <p className="text-indigo-100 italic mb-4">
                "{testimonial.quote}"
              </p>
              <div className="text-[#EA3A70] flex items-center text-sm font-medium">
                <ThumbsUpIcon className="h-4 w-4 mr-2" />
                Verified Client
              </div>
            </div>)}
        </div>
      </div>
      <div className="bg-[#1E1B3F]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-white flex items-center">
                <BookOpenIcon className="h-7 w-7 text-[#EA3A70] mr-3" />
                Case Studies
              </h2>
              <p className="text-indigo-300 mt-2">
                Success stories from businesses like yours
              </p>
            </div>
            <Link to="/case-studies" className="px-4 py-2 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors inline-flex items-center">
              View All
              <ArrowRightIcon className="h-4 w-4 ml-2" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => <div key={index} className="group relative overflow-hidden rounded-xl border border-indigo-500/30 hover:border-[#EA3A70]/50 transition-all">
                <div className="absolute inset-0">
                  <img src={study.image} alt={study.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0826] via-[#0A0826]/80 to-transparent"></div>
                </div>
                <div className="relative p-8 flex flex-col h-full min-h-[320px] justify-end">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-900/50 text-indigo-300 mb-3 w-fit">
                    {study.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#EA3A70] transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-indigo-200/80 mb-6">{study.description}</p>
                  <Link to={`/case-studies/${study.id}`} className="inline-flex items-center text-[#EA3A70] font-medium group-hover:underline">
                    Read Case Study
                    <ArrowRightIcon className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>)}
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden bg-gradient-to-b from-[#1E1B3F] to-[#0A0826]">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to transform your business administration?
          </h2>
          <p className="text-xl text-indigo-200/80 mb-8 max-w-3xl mx-auto">
            Join thousands of forward-thinking businesses that are saving time
            and money with our innovative platform.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-4 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors text-lg font-medium">
              Get Started
            </button>
            <button className="px-8 py-4 bg-indigo-900/50 text-white rounded-lg border border-indigo-500/30 hover:bg-indigo-800/50 transition-colors text-lg font-medium">
              Schedule Demo
            </button>
          </div>
        </div>
      </div>
    </div>;
}