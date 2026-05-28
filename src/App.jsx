import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import PostDetailView from './views/PostDetailView';
import CreatePostView from './views/CreatePostView';
import AboutView from './views/AboutView';
import { initialPosts } from './data/mockPosts';

function App() {
  // Navigation Routing States
  const [view, setView] = useState('home'); // 'home', 'post-detail', 'create-post', 'about'
  const [activePostId, setActivePostId] = useState(null);

  // Global Posts State
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem('aether_posts');
    return savedPosts ? JSON.parse(savedPosts) : initialPosts;
  });

  // Global Light/Dark Theme State
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('aether_theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Save posts to local storage when changed
  useEffect(() => {
    localStorage.setItem('aether_posts', JSON.stringify(posts));
  }, [posts]);

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aether_theme', theme);
  }, [theme]);

  // Toggle Theme handler
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Add Comment handler
  const handleAddComment = (postId, newComment) => {
    setPosts(prevPosts => {
      return prevPosts.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [newComment, ...post.comments]
          };
        }
        return post;
      });
    });
  };

  // Add New Post handler
  const handleCreatePost = (newPost) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
    setView('home');
  };

  // Click on a post card
  const handlePostClick = (id) => {
    setActivePostId(id);
    setView('post-detail');
  };

  // Navigation handlers
  const handleViewChange = (newView) => {
    setView(newView);
    if (newView !== 'post-detail') {
      setActivePostId(null);
    }
  };

  // Render current view
  const renderView = () => {
    switch (view) {
      case 'home':
        return (
          <HomeView 
            posts={posts} 
            onPostClick={handlePostClick} 
          />
        );
      case 'post-detail':
        return (
          <PostDetailView 
            postId={activePostId} 
            posts={posts} 
            onBack={() => handleViewChange('home')} 
            onAddComment={handleAddComment}
            onRelatedPostClick={handlePostClick}
          />
        );
      case 'create-post':
        return (
          <CreatePostView 
            onSubmit={handleCreatePost} 
          />
        );
      case 'about':
        return <AboutView />;
      default:
        return <HomeView posts={posts} onPostClick={handlePostClick} />;
    }
  };

  return (
    <div className="app-layout">
      {/* Dynamic Header */}
      <Header 
        currentView={view} 
        setView={handleViewChange} 
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Area */}
      <main className="main-content-wrapper">
        {renderView()}
      </main>

      {/* Footer Area */}
      <Footer setView={handleViewChange} />
    </div>
  );
}

export default App;
