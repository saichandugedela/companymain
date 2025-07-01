import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeftIcon, CalendarIcon, MapPinIcon, ClockIcon, UserIcon, TagIcon, ShareIcon } from 'lucide-react';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { createClient } from '@supabase/supabase-js';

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

export function BlogDetail() {
  const { postId } = useParams<{ postId: string }>();
  const [blogPost, setBlogPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogPost = async () => {
      if (!postId) {
        console.log('No postId provided');
        setLoading(false);
        return;
      }

      console.log('Fetching blog post with ID:', postId);

      try {
        setLoading(true);
        setError(null);

        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('id', postId)
          .single();

        console.log('Supabase response:', { data, error });

        if (error) {
          console.error('Error fetching blog post:', error);
          setError(`Failed to load blog post: ${error.message}`);
          setLoading(false);
          return;
        }

        if (!data) {
          console.log('No data returned from Supabase');
          setError('Blog post not found');
          setLoading(false);
          return;
        }

        console.log('Data received:', data);

        // Transform the data to match our interface
        const transformedPost: BlogPost = {
          id: data.id,
          title: data.title,
          country: data.country,
          blog_content: data.blog_content,
          image_url: data.image_url,
          created_at: data.created_at,
          author: data.author || 'Business Team',
          category: data.category || 'Business',
          read_time: data.read_time || Math.ceil(data.blog_content.length / 200)
        };

        setBlogPost(transformedPost);
      } catch (error) {
        console.error('Error fetching blog post:', error);
        setError('Failed to load blog post');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPost();
  }, [postId]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const sharePost = () => {
    if (navigator.share) {
      navigator.share({
        title: blogPost?.title,
        text: blogPost?.blog_content.substring(0, 100) + '...',
        url: window.location.href
      });
    } else {
      // Fallback: copy URL to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F0B1F] flex items-center justify-center">
        <div className="text-white text-lg">Loading blog post...</div>
      </div>
    );
  }

  if (error || !blogPost) {
    return (
      <div className="min-h-screen bg-[#0F0B1F]">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Blog Post Not Found</h1>
          <p className="text-gray-300 mb-8">
            {error || 'The requested blog post could not be found. Please check the URL or try again.'}
          </p>
          <div className="space-y-4">
            <Link 
              to="/blog"
              className="inline-flex items-center px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 transition-colors mr-4"
            >
              <ArrowLeftIcon className="h-5 w-5 mr-2" />
              Back to Blog
            </Link>
            <button 
              onClick={() => window.location.reload()}
              className="inline-flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0B1F]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative">
        <div className="h-96 relative overflow-hidden">
          <img
            src={blogPost.image_url}
            alt={blogPost.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-[#EA3A70] text-white mb-4">
                <MapPinIcon className="h-4 w-4 mr-1" />
                {blogPost.country}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {blogPost.title}
              </h1>
              <div className="flex items-center justify-center space-x-6 text-gray-300">
                <div className="flex items-center">
                  <CalendarIcon className="h-4 w-4 mr-1" />
                  {blogPost.created_at && formatDate(blogPost.created_at)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 max-h-[70vh] overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          {/* Back Button and Share */}
          <div className="flex items-center justify-between mb-8">
            <Link 
              to="/blog"
              className="inline-flex items-center text-[#EA3A70] hover:text-[#EA3A70]/80 font-medium transition-colors"
            >
              <ArrowLeftIcon className="h-5 w-5 mr-2" />
              Back to Blog
            </Link>
            <button
              onClick={sharePost}
              className="inline-flex items-center text-gray-400 hover:text-white transition-colors"
            >
              <ShareIcon className="h-5 w-5 mr-2" />
              Share
            </button>
          </div>

          {/* Category Badge */}
          {blogPost.category && (
            <div className="mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-700 text-gray-300">
                <TagIcon className="h-4 w-4 mr-1" />
                {blogPost.category}
              </span>
            </div>
          )}

          {/* Blog Content */}
          <article className="max-w-none">
            {formatBlogContent(blogPost.blog_content)}
          </article>
        </div>
      </section>

      <Footer />
    </div>
  );
} 