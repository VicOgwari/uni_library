import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCommentDots, faDownload, faEye } from '@fortawesome/free-solid-svg-icons';

const DocumentCard = ({ document, backgroundColor }) => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false); // State to track hover status
  const [bg, setBg] = useState(backgroundColor); // Dynamic background color from props

  const cardStyle = {
    flex: '0 0 auto',
    width: '100%',
    height: '100%',
    marginRight: '0px',
    textAlign: 'center',
    backgroundColor: hovered? 'rgb(225, 235, 247)' : bg, // Background color controlled by state
    borderRadius: '10px',
    boxShadow: hovered ? '0 8px 16px rgba(0, 0, 0, 0.2)' : '0 4px 8px rgba(0, 0, 0, 0.2)', // Adjust shadow on hover
    padding: '10px',
    transform: hovered ? 'translateY(-5px)' : 'translateY(0)', // Adjust position on hover
    transition: 'transform 0.3s ease, box-shadow 0.3s ease', // Smooth transition effects
  };

  const cardStyle1 = {
    flex: '0 0 auto',
    width: '143px',
    height: '150px',
    marginRight: '0px',
    textAlign: 'center',
    borderRadius: '10px',
    boxShadow: hovered ? '0 8px 16px rgba(0, 0, 0, 0.2)' : '0 4px 8px rgba(0, 0, 0, 0.2)', // Adjust shadow on hover
    transform: hovered ? 'translateY(-5px)' : 'translateY(0)', // Adjust position on hover
    transition: 'transform 0.3s ease, box-shadow 0.3s ease', // Smooth transition effects
  };

  const statsbarStyle = {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: hovered? 'rgb(225, 235, 247)' : bg, // Background color controlled by state
    borderRadius: '10px',
    boxShadow: hovered ? '0 8px 16px rgba(0, 0, 0, 0.2)' : '0 4px 8px rgba(0, 0, 0, 0.2)', // Adjust shadow on hover
    padding: '5px',
    height: '80px', 
    width: '163px', 
    marginTop: '10px'
  };

  const iconStyle = {
    fontSize: '15px',
    color: '#555',
    marginRight: '3px'
  };

  const openDocument = () => {
    window.open(`/document/${document.docId}`, '_blank');
  };

  return (
    <div
      className="document"
      onClick={openDocument}
      style={cardStyle1}
      onMouseEnter={() => setHovered(true)} // Set hovered to true on mouse enter
      onMouseLeave={() => setHovered(false)} // Set hovered to false on mouse leave
    >
      <div style={cardStyle}>
        <img
          src={document.image}
          alt={document.title}
          style={{ width: '120px', height: '100px', objectFit: 'cover', borderRadius: '5px' }}
        />
        <p style={{ marginTop: '8px', fontSize: '14px' }}>{document.title}</p>
        <p
          onClick={() => document.publisherId === null ? null :  navigate(`/profile/${document.publisherId}`)}
          style={{ cursor: 'pointer', fontSize: '12px', color: 'blue'}}
        >
          {document.publisher}
        </p>
      </div>

      <div style={statsbarStyle}>
        <div style={{flex: '1'}}>
          <FontAwesomeIcon icon={faEye} style={iconStyle} />
          <span>{document.views || 0}</span>
        </div>
        <div style={{flex: '1'}}>
          <FontAwesomeIcon icon={faDownload} style={iconStyle} />
          <span>{document.downloads || 0}</span>
        </div>
        <div style={{flex: '1'}}>
          <FontAwesomeIcon icon={faCommentDots} style={iconStyle} />
          <span>{document.comments || 0}</span>
        </div>
      </div>
    </div>
  );
};

export default DocumentCard;
