import React from 'react';
import DocumentCard from '../DocumentCard';
import VideoCard from '../VideoCard';
import '../Pages/ContributionTracker.css'

const ContributionTracker = ({ documents, videos, blogPosts }) => {
  return (
    <div className="contribution-tracker">
      <h3>Published Documents</h3>
      <div className="document-shelf" style={{ display: 'flex', overflowX: 'scroll' }}>
        {documents.map((doc, index) => (
          <DocumentCard key={index} document={doc} backgroundColor="#f1f1f1" />
        ))}
      </div>

      <h3>Published Videos</h3>
      <div className="video-shelf" style={{ display: 'flex', overflowX: 'scroll' }}>
        {videos.map((vid, index) => (
          <VideoCard key={index} video={vid} backgroundColor="#ffe6e6" />
        ))}
      </div>

      <h3>Blog Posts</h3>
      <div className="blog-posts">
        {blogPosts.map((post, index) => (
          <div key={index} style={{ marginBottom: '10px' }}>
            <h4>{post.title}</h4>
            <p>{post.content.substring(0, 100)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContributionTracker;
