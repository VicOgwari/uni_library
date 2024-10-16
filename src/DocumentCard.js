import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DocumentCard = ({ document, backgroundColor }) => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false); // State to track hover status
  const [bg, setBg] = useState(backgroundColor); // Dynamic background color from props

  const cardStyle = {
    flex: '0 0 auto',
    width: '150px',
    height: '200px',
    marginRight: '15px',
    textAlign: 'center',
    backgroundColor: hovered? 'rgb(225, 235, 247)' : bg, // Background color controlled by state
    borderRadius: '10px',
    boxShadow: hovered ? '0 8px 16px rgba(0, 0, 0, 0.2)' : '0 4px 8px rgba(0, 0, 0, 0.2)', // Adjust shadow on hover
    padding: '10px',
    transform: hovered ? 'translateY(-5px)' : 'translateY(0)', // Adjust position on hover
    transition: 'transform 0.3s ease, box-shadow 0.3s ease', // Smooth transition effects
  };

  const openDocument = () => {
    window.open(`/document/${document.id}`, '_blank');
  };

  return (
    <div
      className="document"
      style={cardStyle}
      onClick={openDocument}
      onMouseEnter={() => setHovered(true)} // Set hovered to true on mouse enter
      onMouseLeave={() => setHovered(false)} // Set hovered to false on mouse leave
    >
      <img
        src={document.image}
        alt={document.title}
        style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '5px' }}
      />
      <p style={{ marginTop: '8px', fontSize: '14px' }}>{document.title}</p>
      <p
        onClick={() => navigate(`/profile/${document.authorId}`)}
        style={{ cursor: 'pointer', fontSize: '12px', color: 'blue' }}
      >
        {document.authorName}
      </p>
    </div>
  );
};

export default DocumentCard;
