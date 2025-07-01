import React, { useState, useEffect } from 'react';
import { SearchIcon, FilterIcon, CalendarIcon, MapPinIcon, ArrowRightIcon, BookOpenIcon, ClockIcon, UserIcon, TagIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { createClient } from '@supabase/supabase-js';

// TODO: Create .env.local file with these variables:
// VITE_SUPABASE_URL=https://ioztpmluibvrvkvywvnp.supabase.co
// VITE_SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpkZnRqbXpjdmRueGZneGNndGhnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDI1MzM2NDgsImV4cCI6MjA1ODEwOTY0OH0.RMmM4DInCRNH4eQ4iEMM90z57ncKo9ZXo6HStzfn8pM

const supabaseUrl = 'https://ioztpmluibvrvkvywvnp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlvenRwbWx1aWJ2cnZrdnl3dm5wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDcxMzY0OTQsImV4cCI6MjA2MjcxMjQ5NH0.E3ktAWoXBGSpb1NIEaj070ZY6LfngvLUXhZ3iNsH-eg';
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface BlogPost {
  id: number;
  title: string;
  country: string;
  blog_content: string;
  image_url: string;
  created_at?: string;
  author?: string;
  category?: string;
  read_time?: number;
}

export function BlogPage() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch blog posts from Supabase
  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        setLoading(true);
        
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error fetching blog posts:', error);
          setError('Failed to load blog posts');
          setLoading(false);
          return;
        }

        if (!data || data.length === 0) {
          console.log('No blog posts found in database');
          setBlogPosts([]);
          setFilteredPosts([]);
          setLoading(false);
          return;
        }

        // Transform the data to match our interface
        const transformedData: BlogPost[] = data.map((post: any) => ({
          id: post.id,
          title: post.title,
          country: post.country,
          blog_content: post.blog_content,
          image_url: post.image_url,
          created_at: post.created_at,
          author: post.author || 'Business Team',
          category: post.category || 'Business',
          read_time: post.read_time || Math.ceil(post.blog_content.length / 200) // Estimate read time
        }));

        setBlogPosts(transformedData);
        setFilteredPosts(transformedData);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
        setError('Failed to load blog posts');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  // Filter posts based on search term and filters
  useEffect(() => {
    let filtered = blogPosts;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.blog_content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.country.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by country
    if (selectedCountry !== 'all') {
      filtered = filtered.filter(post => post.country === selectedCountry);
    }

    setFilteredPosts(filtered);
  }, [blogPosts, searchTerm, selectedCountry]);

  // Get unique countries and categories for filters
  const countries = ['all', ...Array.from(new Set(blogPosts.map(post => post.country).filter(country => country && country.trim() !== '')))];

  const truncateContent = (content: string, maxLength: number = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Remove markdown hash tags, asterisks, and extra whitespace
  function cleanContent(content: string) {
    return content
      .replace(/#+/g, '')
      .replace(/\*/g, '')
      .replace(/\n{2,}/g, '\n')
      .trim();
  }

  // Format content: headings bold, paragraphs spaced
  function formatBlogContent(content: string) {
    const lines = cleanContent(content).split('\n').filter(line => line.trim() !== '');
    return lines.map((line, idx) => {
      // Heading if line starts with number+dot, or common section words
      if (
        /^(\d+\.|introduction|benefits|conclusion|summary|features|overview|key points|case study|results|impact|analysis|background|objective|goal|purpose|solution|strategy|implementation|outcome|result|finding|recommendation|step|section|chapter|part)\b/i.test(
          line.trim()
        )
      ) {
        return (
          <div key={idx} className="mt-6 mb-2 text-lg font-bold text-white">
            {line.trim()}
          </div>
        );
      }
      // Otherwise, treat as paragraph
      return (
        <div key={idx} className="mb-4 text-gray-300 leading-relaxed">
          {line.trim()}
        </div>
      );
    });
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F0B1F] flex items-center justify-center">
        <div className="text-white text-lg">Loading blog posts...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0F0B1F]">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Error Loading Blog Posts</h1>
          <p className="text-gray-300 mb-8">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors"
          >
            Try Again
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0B1F]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <BookOpenIcon className="h-16 w-16 text-[#EA3A70] mx-auto mb-6" />
            <h1 className="text-5xl font-bold text-white mb-6">
              Business Insights & Guides
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover expert insights, practical guides, and the latest updates on business formation, 
              compliance, and growth strategies across Europe.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Search Bar */}
            <div className="relative">
              <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search articles, countries, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-[#1B1537] border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#EA3A70] transition-colors"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              {/* Country Filter */}
              <div className="relative">
                <FilterIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="pl-10 pr-8 py-2 bg-[#1B1537] border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[#EA3A70] transition-colors"
                >
                  {countries.map(country => (
                    <option key={country} value={country}>
                      {country === 'all' ? 'All Countries' : country}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <BookOpenIcon className="h-16 w-16 text-gray-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No articles found</h3>
              <p className="text-gray-400">Try adjusting your search terms or filters</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <article key={post.id} className="bg-[#1B1537] rounded-xl overflow-hidden border border-gray-700 hover:border-[#EA3A70] transition-all duration-300 hover:shadow-2xl hover:shadow-[#EA3A70]/20">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image_url}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#EA3A70] text-white">
                        <MapPinIcon className="h-3 w-3 mr-1" />
                        {post.country}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Content Preview */}
                    <p className="text-gray-300 mb-4 line-clamp-3">{formatBlogContent(truncateContent(post.blog_content, 150))}</p>

                    {/* Read More Button */}
                    <Link
                      to={`/blog/${post.id}`}
                      className="inline-flex items-center text-[#EA3A70] hover:text-[#EA3A70]/80 font-medium transition-colors"
                    >
                      Read More
                      <ArrowRightIcon className="h-4 w-4 ml-2" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#1B1537] to-[#2A1F4F]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated with Latest Insights
          </h2>
          <p className="text-gray-300 mb-8">
            Get the latest business insights, regulatory updates, and expert advice delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-[#0F0B1F] border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#EA3A70]"
            />
            <button className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors font-medium">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}