import React, { useState } from 'react';
import { ArrowRightIcon } from '@heroicons/react/24/solid';
import {Header} from '../../components/layout/Header';
import {Footer} from '../../components/layout/Footer';
import './BlogPage.css';

const blogPosts = [
  {
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80',
    date: 'May 5',
    readTime: '12 min read',
    title: 'From Jugalbandi to Symphony: Harmonizing Indian...',
    link: 'https://www.houseofcompanies.io/post/from-jugalbandi-to-symphony-harmonizing-indian-and-eu-financial-practices',
    category: 'Finance'
  },
  {
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80',
    date: 'May 5',
    readTime: '12 min read',
    title: 'The Blockchain Ledger: Next-Gen Accounting Solution...',
    link: 'https://www.houseofcompanies.io/post/the-blockchain-ledger-next-gen-accounting-solutions-for-indian-eu-transactions',
    category: 'Technology'
  },
  {
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80',
    date: 'April 17',
    readTime: '6 min read',
    title: 'Unlock Global Opportunities: A Comprehensive Guide to...',
    link: 'https://www.houseofcompanies.io/post/unlock-global-opportunities-a-comprehensive-guide-to-branch-registration-for-legal-entities',
    category: 'Business'
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const categories = ['all', 'Business', 'Finance', 'Technology', 'Legal'];

  const filteredPosts = activeCategory === 'all' 
    ? blogPosts
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#0F0B1F]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">
            Our Latest Insights
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Expert analysis, industry trends, and practical guides for managing your international business
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center space-x-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-[#EA3A70]/10 text-[#EA3A70] border border-[#EA3A70]/30'
                  : 'text-gray-400 hover:text-white hover:bg-[#2D2755]/50'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <a
              key={index}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#1B1537] rounded-xl overflow-hidden hover:transform hover:scale-[1.02] transition-all duration-200"
            >
              <div className="relative h-48">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#EA3A70]/90 text-white text-xs font-medium rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-400 mb-3">
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-[#EA3A70] transition-colors">
                  {post.title}
                </h3>
                <div className="flex items-center text-[#EA3A70] text-sm font-medium">
                  Read More
                  <ArrowRightIcon className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="mt-20 bg-[#2D2755]/30 rounded-2xl p-8 md:p-12">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-white mb-4">
              Stay Updated with Our Newsletter
            </h2>
            <p className="text-gray-400 mb-6">
              Get the latest insights and updates delivered straight to your inbox
            </p>
            <form className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-[#1B1537] border border-[#2D2755] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#EA3A70]/50"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#EA3A70] hover:bg-[#EA3A70]/90 text-white rounded-lg font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}