import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const DocumentCard = ({ document, backgroundColor }) => {
  const navigate = useNavigate();
  const cardStyle = {
    flex: '0 0 auto',
    width: '150px',
    height: '200px',
    marginRight: '15px',
    textAlign: 'center',
    backgroundColor: backgroundColor || 'rgb(225, 235, 247)', // Dynamic background color or default
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    padding: '10px',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  };

  const hoverStyle = {
    transform: 'translateY(-5px)',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)',
  };

  return (
    <div 
      className="document" 
      style={cardStyle} 
      onMouseEnter={(e) => e.currentTarget.style = { ...cardStyle, ...hoverStyle }}
      onMouseLeave={(e) => e.currentTarget.style = cardStyle}
    >
      <img src={document.image} alt={document.title} style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '5px' }} />
      <p style={{ marginTop: '8px', fontSize: '14px' }}>{document.title}</p>
      <p 
        onClick={() => navigate(`/profile/${document.authorId}`)} 
        style={{ cursor: 'pointer', fontSize: '12px', color: 'blue' }}>
        {document.authorName}
      </p>
    </div>
  );
};

export default DocumentCard;
