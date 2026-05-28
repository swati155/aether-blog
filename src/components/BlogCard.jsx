import React from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function BlogCard({ post, onClick }) {
  const getCategoryColor = (cat) => {
    switch (cat.toLowerCase()) {
      case 'design': return 'cat-design';
      case 'tech': return 'cat-tech';
      case 'business': return 'cat-business';
      case 'lifestyle': return 'cat-lifestyle';
      default: return 'cat-default';
    }
  };

  return (
    <article className="blog-card glassmorphism animate-fade-in" onClick={() => onClick(post.id)}>
      {/* Image container with zoom */}
      <div className="blog-card-image-container">
        <img 
          src={post.imageUrl} 
          alt={post.title} 
          className="blog-card-image"
          loading="lazy"
        />
        <span className={`blog-card-category ${getCategoryColor(post.category)}`}>
          {post.category}
        </span>
      </div>

      {/* Card Content */}
      <div className="blog-card-content">
        <div className="blog-card-meta">
          <span className="blog-card-meta-item">
            <Calendar size={14} />
            {post.date}
          </span>
          <span className="blog-card-meta-item">
            <Clock size={14} />
            {post.readTime}
          </span>
        </div>

        <h3 className="blog-card-title">{post.title}</h3>
        <p className="blog-card-excerpt">{post.excerpt}</p>
        
        {/* Author & Action */}
        <div className="blog-card-footer">
          <div className="blog-card-author">
            <img 
              src={post.author.avatar} 
              alt={post.author.name} 
              className="blog-card-avatar"
            />
            <span className="blog-card-author-name">{post.author.name}</span>
          </div>
          
          <span className="blog-card-readmore-btn">
            Read Post <ArrowRight size={14} className="arrow-icon" />
          </span>
        </div>
      </div>
    </article>
  );
}
