import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faThumbsDown, faThumbsUp } from '@fortawesome/free-solid-svg-icons';

const Home = () => {
  const navigate = useNavigate();
  const [blogPosts, setBlogPosts] = useState([]);

  useEffect(() => {
    // Fetch blog posts from your backend
    const fetchBlogPosts = async () => {
      try {
        const response = await axios.get('http://localhost:3500/api/blogs');
        setBlogPosts(response.data);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
      }
    };
    fetchBlogPosts();
  }, []);

  function stripTags(html) {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    return tempDiv.textContent || tempDiv.innerText || '';
}

const openPost = (blogId) => {
  window.open(`/blogPost/${blogId}`, '_blank');
};

  return (
    <div>
      {/* Hero section */}
      <section className="hero">
        <div className="container">
          <h1>Welcome to the Online University Library</h1>
          <p>Your gateway to open-source university-level knowledge and resources.</p>
          <button onClick={() => {
            localStorage.setItem('userName', "")
            localStorage.setItem('token', "")

          }}>Explore the Library</button>
        </div>
      </section>

      {/* Featured categories */}
      <section className="categories">
        <div className="category-card">
          <img src="https://via.placeholder.com/100" alt="Engineering" />
          <h3>Engineering</h3>
        </div>
        <div className="category-card">
          <img src="https://via.placeholder.com/100" alt="Business" />
          <h3>Business</h3>
        </div>
        <div className="category-card">
          <img src="https://via.placeholder.com/100" alt="Medicine" />
          <h3>Medicine</h3>
        </div>
        <div className="category-card">
          <img src="https://via.placeholder.com/100" alt="Law" />
          <h3>Law</h3>
        </div>
      </section>

      {/* How it works section */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps-container">
          <div className="step">
            <h4>Step 1</h4>
            <p>Sign up and create your profile.</p>
          </div>
          <div className="step">
            <h4>Step 2</h4>
            <p>Browse or search for educational materials.</p>
          </div>
          <div className="step">
            <h4>Step 3</h4>
            <p>Download or contribute your documents.</p>
          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section className="testimonials">
        <h2>What Our Users Say</h2>
        <div className="testimonials-container">
          <div className="testimonial-card">
            <img src="https://via.placeholder.com/80" alt="User 1" />
            <p>"The library helped me access resources I couldn't find anywhere else."</p>
            <h4>- Jane Doe</h4>
          </div>
          <div className="testimonial-card">
            <img src="https://via.placeholder.com/80" alt="User 2" />
            <p>"A valuable resource for self-study and research."</p>
            <h4>- John Smith</h4>
          </div>
        </div>
      </section>

      {/* Impact statistics section */}
      <section className="stats">
        <h2>Our Impact</h2>
        <div className="stats-container">
          <div className="stat">
            <h3>50k+</h3>
            <p>Books Available</p>
          </div>
          <div className="stat">
            <h3>20k+</h3>
            <p>Students Served</p>
          </div>
          <div className="stat">
            <h3>100+</h3>
            <p>Countries Reached</p>
          </div>
        </div>
      </section>

       {/* Blog section */}
       <section className="blog-section">
        <h2>Blog posts</h2>
        <div className="blog-posts-container">
                {blogPosts.length > 0 ? (
                    blogPosts.map((post, index) => (
                        <div key={index} className="blog-post-card" onClick={() => {openPost(post._id)}}>
                            {/* Post Title */}
                            <h4>{post.title}</h4>
                            
                            {/* Display First Image if available */}
                            {post.images && post.images.length > 0 && (
                                <img
                                    src={post.images[0].url}
                                    alt="Blog Preview"
                                    className="blog-post-image"
                                />
                            )}
                            
                            {/* Post Preview Content */}
                            <p>{stripTags(post.content).substring(0, 170)}...</p>

                            {/* Post Author and Stats */}
                            <div className="blog-post-details">
                                <span style={{marginBottom: '10px'}}>By: {post.author}</span>
                                <div className="blog-post-stats">
                                    <span> <FontAwesomeIcon icon={faEye}/> {post.viewCount || 0}</span>
                                    <span> <FontAwesomeIcon icon={faThumbsUp}/> {post.likeCount || 0}</span>
                                    <span> <FontAwesomeIcon icon={faThumbsDown}/> {post.dislikeCount || 0}</span>
                                    <span> Comments: {post.comments ? post.comments.length : 0}</span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No blog posts available yet. Be the first to create one!</p>
                )}
        </div>
        <button
          className="create-post-button"
          onClick={() => navigate('/blogEditor')}
        >
          Create a Post
        </button>
      </section>
    </div>
  );
}

export default Home;
