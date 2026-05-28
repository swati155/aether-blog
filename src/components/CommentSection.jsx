import React, { useState } from 'react';
import { MessageSquare, Send, User } from 'lucide-react';

export default function CommentSection({ comments, onAddComment }) {
  const [name, setName] = useState('');
  const [commentText, setCommentText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !commentText.trim()) return;

    // Generate a random avatar from Unsplash for visual premium feel
    const randomId = Math.floor(Math.random() * 100);
    const avatar = `https://images.unsplash.com/photo-${1500000000000 + randomId}?auto=format&fit=crop&w=100&h=100&q=80`;

    onAddComment({
      id: Date.now().toString(),
      author: name.trim(),
      avatar: avatar,
      text: commentText.trim(),
      date: 'Just now'
    });

    setName('');
    setCommentText('');
  };

  return (
    <section className="comments-section">
      <div className="comments-header">
        <MessageSquare size={20} className="comments-icon" />
        <h3 className="comments-title">Discussion ({comments.length})</h3>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="comment-form glassmorphism">
        <h4 className="comment-form-title">Join the conversation</h4>
        <div className="comment-form-inputs">
          <div className="input-group">
            <User size={16} className="input-icon" />
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input comment-name-input"
              required
            />
          </div>
          <textarea
            placeholder="Write your comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="form-input comment-text-area"
            rows="4"
            required
          />
          <button type="submit" className="btn-primary comment-submit-btn">
            Post Comment <Send size={14} />
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments-msg">No comments yet. Be the first to share your thoughts!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-card glassmorphism animate-fade-in">
              <img 
                src={comment.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80'} 
                alt={comment.author} 
                className="comment-avatar"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80';
                }}
              />
              <div className="comment-body">
                <div className="comment-meta">
                  <span className="comment-author-name">{comment.author}</span>
                  <span className="comment-date">{comment.date}</span>
                </div>
                <p className="comment-text">{comment.text}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
