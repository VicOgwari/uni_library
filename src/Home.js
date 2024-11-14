import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faThumbsDown, faThumbsUp } from '@fortawesome/free-solid-svg-icons';

const Home = ({schools}) => {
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

        <div className='categories'>
        {
        Object.keys(schools).map((school, index) => (
          <div className="category-card" key={index}>
            <img src={schools[school].imageSrc} alt="Engineering" />
            <h3>{school}</h3>
          </div>
          ))
      }
        </div>
      </section>

  

      <div className='categories'>

      {/* Testimonials section */}
      <section className="testimonials">
        <h2>Partners</h2>
        <div className="testimonials-container">
          <div className="testimonial-card">
            <img src="https://via.placeholder.com/80" alt="User 1" />
            <p>"It's quite simple. Let's make university curriculum education freely accessible. We might unlock unexpected treasures inside the ranks of the people."</p>
            <h4>- yNote Studios. </h4>
          </div>
          <div className="testimonial-card">
            <img src="https://via.placeholder.com/80" alt="User 2" />
            <p>"Books are made of pages. Pages are made of trees. It's a long shot but to spare the trees we might have to digitize the books."</p>
            <h4>- Green Books </h4>
          </div>
        </div>
      </section>

      {/* How it works section */}
      <section className="how-it-works">
        <h2>What to expect</h2>
        <div className="steps-container">
          <div className="step">
            <h4 style={{color: 'white'}}>Library</h4>
            <p>You can get and publish university material inside the vast and conveniently sectioned library.</p>
          </div>
          <div className="step">
            <h4 style={{color: 'white'}}>Studio</h4>
            <p>Produce your very own high quality audio-visual lectures using the elaborate studio designed to provide a teaching environment. </p>
          </div>
          <div className="step">
            <h4 style={{color: 'white'}}>Publisher</h4>
            <p>The objective here is to de-centralize the classroom and digitize the university curriculum. You can publish university material (documents & lectures) for other researchers to find them. </p>
          </div>
          {/* <div className="step">
            <h4 style={{color: 'white'}}>Blog posts</h4>
            <p>For literature lovers and news writers, we have provided a writing canvas where ideas can flow freely. Begin your blogging journey with us.</p>
          </div> */}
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

      </div>
      
      

       {/* Blog section */}
       <section className="blog-section">
        <h2 style={{color: 'white'}}>Popular stories</h2>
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
