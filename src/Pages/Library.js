import React, { useRef } from 'react'
import SelectableBox from '../SelectableBox';
import { useState } from 'react';

const Library = ({label1, imageSrc}) => {

    const [isSelected, setSelected] = useState(false)
    const [isHovered, setHovered] = useState(false)
    const schoolContainerRef = useRef(null); // Using useRef to reference the school container


    // const containerStyle = {
    //   display: 'grid',
    //   gridAutoFlow: 'column', // Ensures the grid flows horizontally
    //   gridAutoColumns: 'minmax(250px, 1fr)', // Defines the minimum and maximum width of each grid item
    //   overflowX: 'auto',
    //   padding: '10px 0',
    //   scrollBehavior: 'smooth', // Smooth scroll when using the buttons
    // };
    
    const containerStyle = {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', // Automatically adjusts the number of columns
      gap: '10px', // Spacing between grid items
      overflowX: 'auto',
      padding: '10px 0',
      scrollBehavior: 'smooth', // Smooth scroll behavior for horizontal overflow
    };
    

    const handleMouseEnter = () => {
      setHovered(true)
    }

    const handleMouseDown = () => {
      setSelected(true)
    }

    const handleMouseUp = () => {
      setSelected(false)
    }

    const handleMouseExit = () => {
      setHovered(false)
    }

    const handleSelect = () => {
        setSelected(!isSelected)
    }

    const scrollLeft = () => {
      if (schoolContainerRef.current) {
        schoolContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
      }
    };
  
    const scrollRight = () => {
      if (schoolContainerRef.current) {
        schoolContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
      }
    };
    
  
      
      const boxStyle = {
        flex: '0 0 auto', // Prevent the boxes from shrinking or expanding
        borderRadius: '10px',
        position: 'relative',
        overflow: 'hidden', // Ensures image doesn't overflow the box
        background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
        border: '2px solid #ccc',
        borderColor: '#000',
        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '250px',
        height: '300px', // Fixed height for consistency
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column', // Stack elements vertically
        justifyContent: 'space-between', // Space between main content and sidebar
       // justifyContent: 'flex-end', // Push text to the bottom
        transition: 'transform 0.3s ease, box-shadow 0.3s ease', // Smooth transition for hover effect
      };

      // const selectedBoxStyle = {
      //   ...boxStyle,
      //   background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
      //   boxShadow: '0px 6px 8px rgba(0, 0, 0, 0.2)',
      // };

      const boxHoverStyle = {
        ...boxStyle,
        background: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
        boxShadow: '0px 6px 8px rgba(0, 0, 0, 0.2)',
        transform: 'scale(1.05)', // Slightly enlarges the box on hover
      };
      
      const imageStyle = {
        width: '90%',
        height: '80%', // Image takes up most of the box
        objectFit: 'cover', // Cover the box area while maintaining aspect ratio
      };
      
      const textStyle = {
        backgroundColor: 'rgba(255, 255, 255, 0.8)', // Semi-transparent background for text
        padding: '10px',
        width: '100%',
        boxSizing: 'border-box',
      };

      const sidebarStyle = {
        display: 'flex',
        justifyContent: 'center',
        overflowX: 'auto', // Enable horizontal scrolling
        flexDirection: 'row',
        alignItems: 'center',
        padding: '10px',
        borderTop: '2px solid #ccc',
        backgroundColor: '#f8f9fa',
      };

      const logoStyle = {
        flex: '0 0 auto', // Ensure logos don't shrink and take up space as needed
        width: '20px',
        height: '20px',
        margin: '0 3px',
        objectFit: 'cover'
      };

      const buttonContainerStyle = {
        marginTop: '20px',
        display: 'flex',
        justifyContent: 'center',
        gap: '20px', // Spacing between the scroll buttons
      };
      
      const buttonStyle = {
        padding: '10px 20px',
        fontSize: '16px',
        cursor: 'pointer',
        border: 'none',
        borderRadius: '5px',
        backgroundColor: '#007bff',
        color: '#fff',
        transition: 'background-color 0.3s',
      };
      
      buttonStyle[':hover'] = {
        backgroundColor: '#0056b3',
      };

      const schools = {
        "Agriculture & Enterprise Development": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Agriculture"
        },
        "Applied Human Sciences": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Applied+Human+Sciences"
        },
        "Business": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Business"
        },
        "Economics": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Economics"
        },
        "Education": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Education"
        },
        "Engineering & Technology": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Engineering"
        },
        "Environmental Studies": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Environmental+Studies"
        },
        "Hospitality & Tourism": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Hospitality"
        },
        "Humanities & Social Sciences": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Humanities"
        },
        "Law": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Law"
        },
        "Medicine": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Medicine"
        },
        "Public Health": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Public+Health"
        },
        "Pure & Applied Sciences": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Pure+%26+Applied+Sciences"
        },
        "Visual & Performing Art": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Visual+%26+Performing+Art"
        },
        "Confucius Institute": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Confucius+Institute"
        },
        "Peace & Security Studies": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Peace+%26+Security+Studies"
        },
        "Creative Arts, Film & Media Studies": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Creative+Arts"
        },
        "Architecture": {
          imageSrc: "https://via.placeholder.com/250x250.png?text=Architecture"
        }
      };
      
      
      
  return (
    <div style={{ textAlign: 'center', backgroundColor: '#e0f7fa', padding: '20px'}}>
      <h1 style={{fontSize: '3rem'}}> University Library </h1>   
      <p style={{fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto 30px',
         lineHeight: '1.5', color: '#000'}}> 
         Explore various fields of education. This is an initaitive to make university-level education open source. 
         Take full advantage of this library by publishing and acquiring research papers and curriculum contnet.  </p>
      <div style={containerStyle} ref = {schoolContainerRef}>
        {
          Object.keys(schools).map((school, index) => (
            <SelectableBox 
            key={index} label1={school} imageSrc={schools[school].imageSrc}/>
          ))
        }
        
      </div>

      <div style={buttonContainerStyle}>
        <button onClick={scrollLeft} style={buttonStyle}>Scroll Left</button>
        <button onClick={scrollRight} style={buttonStyle}>Scroll Right</button>
      </div>
    </div>
  )
}

export default Library
