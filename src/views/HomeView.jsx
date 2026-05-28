import React, { useState, useMemo } from 'react';
import { Search, Filter, BookOpen, ArrowRight } from 'lucide-react';
import BlogCard from '../components/BlogCard';

export default function HomeView({ posts, onPostClick }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Categories list
  const categories = useMemo(() => {
    const list = new Set(posts.map(p => p.category));
    return ['All', ...Array.from(list)];
  }, [posts]);

  // Find the featured post
  const featuredPost = useMemo(() => {
    return posts.find(p => p.featured) || posts[0];
  }, [posts]);

  // Filtered posts list (excluding the featured post from the grid if it's the default view)
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      // Don't show featured post in grid if there's no active search/filter
      if (selectedCategory === 'All' && !searchQuery.trim() && post.id === featuredPost?.id) {
        return false;
      }
      
      const matchesCategory = selectedCategory === 'All' || post.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery, featuredPost]);

  return (
    <div className="home-view container animate-fade-in">
      {/* Featured Hero Section */}
      {featuredPost && selectedCategory === 'All' && !searchQuery && (
        <section className="hero-section glassmorphism" onClick={() => onPostClick(featuredPost.id)}>
          <div className="hero-image-wrapper">
            <img 
              src={featuredPost.imageUrl} 
              alt={featuredPost.title} 
              className="hero-image"
            />
            <span className="hero-category-tag">{featuredPost.category}</span>
          </div>
          <div className="hero-details">
            <span className="hero-meta">{featuredPost.date} &bull; {featuredPost.readTime}</span>
            <h1 className="hero-post-title">{featuredPost.title}</h1>
            <p className="hero-post-excerpt">{featuredPost.excerpt}</p>
            
            <div className="hero-footer">
              <div className="hero-author">
                <img 
                  src={featuredPost.author.avatar} 
                  alt={featuredPost.author.name} 
                  className="hero-author-avatar"
                />
                <div className="hero-author-info">
                  <span className="hero-author-name">{featuredPost.author.name}</span>
                  <span className="hero-author-role">Featured Author</span>
                </div>
              </div>
              
              <span className="hero-read-btn btn-primary">
                Read Article <ArrowRight size={16} />
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Filter and Search Controls */}
      <section className="controls-section glassmorphism">
        <div className="search-bar-wrapper">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="Search stories, topics, or authors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input search-input"
          />
        </div>

        <div className="category-filters-scroll">
          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid of posts */}
      <section className="posts-grid-section">
        {filteredPosts.length > 0 ? (
          <div className="grid-cols-1 grid-cols-2 grid-cols-3">
            {filteredPosts.map((post) => (
              <BlogCard 
                key={post.id} 
                post={post} 
                onClick={onPostClick}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state glassmorphism">
            <BookOpen size={48} className="empty-icon" />
            <h3>No stories found</h3>
            <p>We couldn't find any articles matching "{searchQuery}" in category "{selectedCategory}".</p>
            <button 
              className="btn-primary empty-reset-btn"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
