import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SelectableBox = ({ label1, imageSrc }) => {
  const [isHovered, setHovered] = useState(false);
  const navigate = useNavigate();

  const handleMouseEnter = () => setHovered(true);
  const handleMouseExit = () => setHovered(false);

  const handleSelect = () => {
    navigate(`/departmentShelf/${label1}`); // Navigate to DepartmentShelf with school name
  };

  const boxStyle = {
    borderRadius: '10px',
    position: 'relative',
    overflow: 'hidden',
    background: '#e0c097', // Chocolate bar-like color
    border: '2px solid #8B5A2B', // Darker border for chocolate effect
    boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.2)', // Softer shadow
    boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '250px',
    height: '200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  };

  const boxHoverStyle = {
    ...boxStyle,
    background: '#d1b186',
    boxShadow: '0px 6px 8px rgba(0, 0, 0, 0.3)',
    transform: 'scale(1.05)',
  };

  const imageStyle = {
    width: '100%',
    height: '80%',
    objectFit: 'cover',
  };

  const textStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.8)', // Semi-transparent background for text
    padding: '10px',
    textAlign: 'center',
    borderTop: '2px solid #8B5A2B', // Match the border color
    width: '100%',
    boxSizing: 'border-box',
  };

  const sidebarStyle = {
    display: 'flex',
    justifyContent: 'center',
    overflowX: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '10px',
    borderTop: '2px solid #ccc',
    backgroundColor: '#f8f9fa',
  };

  const logoStyle = {
    flex: '0 0 auto',
    width: '20px',
    height: '20px',
    margin: '0 3px',
    objectFit: 'cover',
  };

  return (
    <div
      style={isHovered ? boxHoverStyle : boxStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseExit}
      onClick={handleSelect}
    >
      <img src={imageSrc} alt={label1} style={imageStyle} />
      <div style={textStyle}>{label1}</div>

      <div style={sidebarStyle}>
        <img src="https://via.placeholder.com/20.png?text=K.U" alt="Uni logo" style={logoStyle} />
        <img src="https://via.placeholder.com/20.png?text=JKUAT" alt="Uni logo" style={logoStyle} />
        <img src="https://via.placeholder.com/20.png?text=UON" alt="Uni logo" style={logoStyle} />
        <img src="https://via.placeholder.com/20.png?text=UOE" alt="Uni logo" style={logoStyle} />
        <img src="https://via.placeholder.com/20.png?text=E" alt="Uni logo" style={logoStyle} />
        <img src="https://via.placeholder.com/20.png?text=F" alt="Uni logo" style={logoStyle} />
      </div>
    </div>
  );
};

export default SelectableBox;
