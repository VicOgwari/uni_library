import React from 'react';
import './Home.css';

const Home = () => {
  console.log(localStorage.getItem('userName'));

  return (
    <div>
      {/* Hero section */}
      <section className="hero">
        <div className="container">
          <h1>Welcome to the Online University Library</h1>
          <p>Your gateway to open-source university-level knowledge and resources.</p>
          <button>Explore the Library</button>
        </div>
      </section>

      {/* About us section */}
      <section className="about">
        <h2>About Us</h2>
        <p>
          We provide access to an extensive collection of academic resources, 
          allowing students, researchers, and self-learners to explore fields of 
          study and gain access to educational materials they might not have access to otherwise.
        </p>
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
    </div>
  );
}

export default Home;
