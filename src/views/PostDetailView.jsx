import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Share2, Link2, Check, Calendar, Clock } from 'lucide-react';

const Twitter = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Linkedin = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
import CommentSection from '../components/CommentSection';
import BlogCard from '../components/BlogCard';

export default function PostDetailView({ postId, posts, onBack, onAddComment, onRelatedPostClick }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  // Find current post
  const post = useMemo(() => {
    return posts.find(p => p.id === postId);
  }, [posts, postId]);

  // Scroll Progress handler
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Reset scroll to top when mounting a new post detail
    window.scrollTo(0, 0);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [postId]);

  // Find related posts (same category, excluding current post, max 3)
  const relatedPosts = useMemo(() => {
    if (!post) return [];
    return posts
      .filter(p => p.category === post.category && p.id !== post.id)
      .slice(0, 3);
  }, [posts, post]);

  // Copy Link share handler
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  if (!post) {
    return (
      <div className="container error-view animate-fade-in">
        <h2>Post not found</h2>
        <button onClick={onBack} className="btn-primary">
          <ArrowLeft size={16} /> Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="post-detail-view animate-fade-in">
      {/* Scroll Progress Bar */}
      <div 
        className="scroll-progress-bar" 
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="post-container container">
        {/* Navigation Action */}
        <button onClick={onBack} className="back-btn">
          <ArrowLeft size={18} /> Back to stories
        </button>

        {/* Article Header */}
        <header className="post-header">
          <span className="post-category-tag-detail">{post.category}</span>
          <h1 className="post-title-detail">{post.title}</h1>
          <p className="post-excerpt-detail">{post.excerpt}</p>
          
          <div className="post-meta-detail">
            <div className="post-author-detail">
              <img 
                src={post.author.avatar} 
                alt={post.author.name} 
                className="post-author-avatar-detail"
              />
              <div className="post-author-info-detail">
                <span className="post-author-name-detail">{post.author.name}</span>
                <span className="post-author-bio-detail">{post.author.bio}</span>
              </div>
            </div>
            
            <div className="post-date-time-detail">
              <span className="meta-item"><Calendar size={14} /> {post.date}</span>
              <span className="meta-item"><Clock size={14} /> {post.readTime}</span>
            </div>
          </div>
        </header>

        {/* Hero Image */}
        <div className="post-hero-image-wrapper">
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            className="post-hero-image"
          />
        </div>

        {/* Two column article layout: left share sidebar, center article body */}
        <div className="post-layout-grid">
          {/* Share Sidebar */}
          <aside className="post-share-sidebar">
            <div className="share-sticky-content">
              <span className="share-title">Share Story</span>
              <a 
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="share-btn-round"
                aria-label="Share on Twitter"
              >
                <Twitter size={16} />
              </a>
              <a 
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="share-btn-round"
                aria-label="Share on LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <button 
                onClick={handleCopyLink} 
                className="share-btn-round"
                aria-label="Copy page link"
              >
                {copied ? <Check size={16} className="share-success-icon" /> : <Link2 size={16} />}
              </button>
            </div>
          </aside>

          {/* Article Main Text */}
          <article className="post-body-content">
            <div 
              className="article-text"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>
        </div>

        {/* Comments Section */}
        <div className="post-comments-container">
          <CommentSection 
            comments={post.comments} 
            onAddComment={(newComment) => onAddComment(post.id, newComment)} 
          />
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="related-posts-section">
            <h2 className="related-posts-title">Related Stories</h2>
            <div className="grid-cols-1 grid-cols-2 grid-cols-3">
              {relatedPosts.map((rPost) => (
                <BlogCard 
                  key={rPost.id} 
                  post={rPost} 
                  onClick={onRelatedPostClick}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
