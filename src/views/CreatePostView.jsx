import React, { useState } from 'react';
import { Eye, Edit3, Image as ImageIcon, FileText, AlertCircle, CheckCircle } from 'lucide-react';

// Pre-defined Unsplash collections for easy professional pictures
const IMAGE_PRESETS = [
  { label: 'Technology', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80' },
  { label: 'Design UI', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80' },
  { label: 'Workspace', url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80' },
  { label: 'Mindfulness', url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80' }
];

export default function CreatePostView({ onSubmit }) {
  const [activeTab, setActiveTab] = useState('write'); // 'write' or 'preview'
  
  // Form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Tech');
  const [imageUrl, setImageUrl] = useState(IMAGE_PRESETS[0].url);
  const [excerpt, setExcerpt] = useState('');
  const [readTime, setReadTime] = useState('5 min read');
  const [authorName, setAuthorName] = useState('Jane Doe');
  const [authorBio, setAuthorBio] = useState('UX Researcher & technology writer.');
  const [content, setContent] = useState('');
  
  const [validationError, setValidationError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !excerpt.trim()) {
      setValidationError('Please fill in the title, excerpt, and article content.');
      return;
    }

    setValidationError('');
    setSuccess(true);

    // Format content paragraphs
    const formattedContent = content
      .split('\n\n')
      .map(para => `<p>${para.replace(/\n/g, '<br />')}</p>`)
      .join('');

    const newPost = {
      id: Date.now().toString(),
      title: title.trim(),
      excerpt: excerpt.trim(),
      category: category,
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: readTime,
      featured: false,
      author: {
        name: authorName.trim() || 'Anonymous',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
        bio: authorBio.trim() || 'Contributor writer.'
      },
      content: formattedContent,
      comments: []
    };

    setTimeout(() => {
      onSubmit(newPost);
    }, 1500);
  };

  return (
    <div className="create-post-view container animate-fade-in">
      <div className="view-header">
        <h1 className="view-title">Draft a New Story</h1>
        <p className="view-subtitle">Share your perspective with the Aether reader network.</p>
      </div>

      {/* Editor Toggles */}
      <div className="editor-tabs">
        <button 
          onClick={() => setActiveTab('write')}
          className={`editor-tab-btn ${activeTab === 'write' ? 'active' : ''}`}
        >
          <Edit3 size={16} /> Write
        </button>
        <button 
          onClick={() => setActiveTab('preview')}
          className={`editor-tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
        >
          <Eye size={16} /> Live Preview
        </button>
      </div>

      {validationError && (
        <div className="validation-error animate-fade-in">
          <AlertCircle size={18} />
          <span>{validationError}</span>
        </div>
      )}

      {success && (
        <div className="success-banner animate-fade-in">
          <CheckCircle size={18} />
          <span>Success! Publishing your story and redirecting...</span>
        </div>
      )}

      {activeTab === 'write' ? (
        <form onSubmit={handleSubmit} className="editor-grid glassmorphism">
          {/* Main content inputs */}
          <div className="editor-main-panel">
            <div className="input-group-vertical">
              <label htmlFor="title" className="input-label">Title</label>
              <input
                id="title"
                type="text"
                placeholder="Name your story..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="form-input editor-title-input"
                required
              />
            </div>

            <div className="input-group-vertical">
              <label htmlFor="excerpt" className="input-label">Short Summary</label>
              <input
                id="excerpt"
                type="text"
                placeholder="What is this story about? (displays on card listings)"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                className="form-input"
                maxLength="180"
                required
              />
            </div>

            <div className="input-group-vertical">
              <label htmlFor="content" className="input-label">Story Body</label>
              <textarea
                id="content"
                placeholder="Write your thoughts here. Use double line breaks (press enter twice) to start new paragraphs..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="form-input editor-content-area"
                rows="14"
                required
              />
            </div>
          </div>

          {/* Sidebar configuration */}
          <div className="editor-sidebar-panel">
            <div className="input-group-vertical">
              <label className="input-label">Category</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="form-input"
              >
                <option value="Tech">Tech</option>
                <option value="Design">Design</option>
                <option value="Business">Business</option>
                <option value="Lifestyle">Lifestyle</option>
              </select>
            </div>

            <div className="input-group-vertical">
              <label className="input-label">Estimated Read Time</label>
              <input
                type="text"
                placeholder="e.g. 5 min read"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="input-group-vertical">
              <label className="input-label">Story Cover Image URL</label>
              <input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="form-input"
              />
              
              {/* Presets */}
              <div className="presets-area">
                <span className="presets-title">Presets:</span>
                <div className="presets-row">
                  {IMAGE_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setImageUrl(preset.url)}
                      className={`preset-btn ${imageUrl === preset.url ? 'active' : ''}`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="author-panel-editor">
              <span className="author-panel-title">Author Information</span>
              <div className="input-group-vertical">
                <label className="input-label">Name</label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
              <div className="input-group-vertical">
                <label className="input-label">Short Bio</label>
                <textarea
                  value={authorBio}
                  onChange={(e) => setAuthorBio(e.target.value)}
                  className="form-input"
                  rows="2"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary publish-story-btn">
              Publish Story
            </button>
          </div>
        </form>
      ) : (
        /* Real-time Preview */
        <div className="preview-container grid-cols-1">
          <div className="preview-label-tag">How it will look in detailed view:</div>
          
          <div className="preview-page glassmorphism">
            <header className="post-header">
              <span className="post-category-tag-detail">{category}</span>
              <h1 className="post-title-detail">{title || 'Story Title Placeholder'}</h1>
              <p className="post-excerpt-detail">{excerpt || 'Story short description will display here.'}</p>
              
              <div className="post-meta-detail">
                <div className="post-author-detail">
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" 
                    alt={authorName} 
                    className="post-author-avatar-detail"
                  />
                  <div className="post-author-info-detail">
                    <span className="post-author-name-detail">{authorName || 'Author Name'}</span>
                    <span className="post-author-bio-detail">{authorBio || 'Author Bio details.'}</span>
                  </div>
                </div>
                <div className="post-date-time-detail">
                  <span className="meta-item">Today</span>
                  <span className="meta-item">{readTime}</span>
                </div>
              </div>
            </header>

            <div className="post-hero-image-wrapper">
              <img 
                src={imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'} 
                alt="Story Hero Preview" 
                className="post-hero-image"
              />
            </div>

            <article className="post-body-content">
              <div className="article-text">
                {content ? (
                  content.split('\n\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))
                ) : (
                  <p className="placeholder-text">Write content inside the Editor tab to see it previewed here...</p>
                )}
              </div>
            </article>
          </div>
        </div>
      )}
    </div>
  );
}
