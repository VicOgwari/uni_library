import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faThumbsUp, faThumbsDown, faShare } from '@fortawesome/free-solid-svg-icons';
import { useParams } from 'react-router-dom';
import './BlogPostView.css';
import { jwtDecode } from 'jwt-decode';

const BlogPostView = () => {
  const [blogData, setBlogData] = useState(null);
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [dislikes, setDislikes] = useState(0);
  const [userReaction, setUserReaction] = useState(null);
  const [viewer, setViewer] = useState(null);
  const [userId, setUserId] = useState(null);
  const { blogId } = useParams();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userName = localStorage.getItem('userName');

    if (userName) {
      setViewer(userName);
    }
    if (token) {
      const decoded = jwtDecode(token);
      setUserId(decoded.userId);
    }
    const fetchBlogPost = async () => {
      try {
        const response = await fetch(`http://localhost:3500/api/blogs/${blogId}`);
        if (response.ok) {
          const data = await response.json();
          setBlogData(data);
          setLikes(data.likeCount || 0);
          setDislikes(data.dislikeCount || 0);

          // Determine if the user has liked or disliked
          if (data.likedBy.includes(userId)) setUserReaction('like');
          else if (data.dislikedBy.includes(userId)) setUserReaction('dislike');
        } else {
          console.error("Failed to fetch blog post.");
        }
      } catch (error) {
        console.error("Error fetching blog post:", error);
      }
    };

    const incrementViewCount = async () => {
      try {
        await fetch(`http://localhost:3500/api/blogs/${blogId}/view`, { method: 'PATCH' });
      } catch (error) {
        console.error("Error updating view count:", error);
      }
    };

    fetchBlogPost();
    incrementViewCount();
  }, [blogId]);

  const handleReaction = async (reaction) => {
    if (reaction === userReaction) return; // No-op if the user is repeating the same action

    try {
      const endpoint = reaction === 'like' ? `${blogId}/like` : `${blogId}/dislike`;
      const response = await fetch(`http://localhost:3500/api/blogs/${endpoint}`, { method: 'PATCH',
         headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`, // Attach the JWT token here
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ userId, reaction }), // Pass userId here

    });
      const data = await response.json();
      setLikes(data.likeCount);
      setDislikes(data.dislikeCount);

      // Update user reaction state
      setUserReaction(reaction);
    } catch (error) {
      console.error(`Error updating ${reaction} status:`, error);
    }
  };

 const handleShare = () => {
  const shareData = {
    title: blogData.title,
    text: blogData.content.slice(0, 100) + "...", // Short preview of the content
    url: window.location.href,
  };

  if (navigator.share) {
    navigator.share(shareData)
      .then(() => console.log('Blog post shared successfully'))
      .catch((error) => console.error('Error sharing:', error));
  } else {
    // Fallback: open links to social platforms
    const encodedUrl = encodeURIComponent(shareData.url);
    const twitterUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(shareData.text)}`;
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;

    window.open(twitterUrl, '_blank');
    window.open(facebookUrl, '_blank');
  }
};


  const handleAddComment = async () => {
    if (newComment.trim() === '') return;
    try {
      const response = await fetch(`http://localhost:3500/api/blogs/${blogId}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: newComment, author: viewer? viewer : 'Anonymous' }),
      });
      if (response.ok) {
        const addedComment = await response.json();
        setComments((prevComments) => [...prevComments, addedComment]);
        setNewComment(''); // Clear the input field
      }
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  return (
    <div className="blog-post-view">
      <div className="blog-content-section" style={{ backgroundColor: blogData?.backgroundColor || '#ffffff' }}>
        {blogData ? (
          <>
            <h1 className="blog-title">{blogData.title}</h1>
            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: blogData.content }}
            />
          </>
        ) : (
          <p>Loading blog post...</p>
        )}
      </div>

        <div className="interaction-panel">
            <div className='like-dislike-section'>
              <button
                style={{backgroundColor: 'green'}}
                className={`like-button ${userReaction === 'like' ? 'active' : ''}`}
                onClick={() => handleReaction('like')}
              >
                <FontAwesomeIcon icon={faThumbsUp} /> {likes}
              </button>
              <button
                style={{backgroundColor: 'crimson'}}
                className={`dislike-button ${userReaction === 'dislike' ? 'active' : ''}`}
                onClick={() => handleReaction('dislike')}
              >
                <FontAwesomeIcon icon={faThumbsDown} /> {dislikes}
              </button>
              <button
                style={{backgroundColor: 'sienna'}}
                className='share-button'
                onClick={handleShare}
              >
                <FontAwesomeIcon icon={faShare} /> {likes}
              </button>
            </div>
            
          <div className="comments-section">
            <h2>Comments</h2>

            <div className="add-comment">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
              />
              <button onClick={handleAddComment}>Add Comment</button>
            </div>

            <div className="comments-list">
              {comments.map((comment, index) => (
                <div key={index} className="comment">
                  <p>{comment.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

    </div>
  );
};

export default BlogPostView;
