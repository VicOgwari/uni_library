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
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Agriculuture.png?alt=media&token=b5d46e53-48d9-44e9-8d4d-a31d35ede1c2"
        },
        "Applied Human Sciences": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/applied%20human%20sciences.png?alt=media&token=d1d75fc0-4adf-43a4-8159-919fcbe0c45c"
        },
        "Business": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Business.png?alt=media&token=8ecb41b0-ff0e-48b9-95c1-fb6d20a63e78"
        },
        "Economics": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Economics.png?alt=media&token=3da2b8bf-28f3-4471-98e9-ac19643ced0e"
        },
        "Education": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Education.png?alt=media&token=573939c5-57d6-44ff-8c0e-d40c91244d15"
        },
        "Engineering & Technology": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Engineering%20and%20Technology.png?alt=media&token=ab05dc6f-d17c-4574-ad77-4e0773f1ef46"
        },
        "Environmental Studies": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Environmental%20Studies.png?alt=media&token=8942bc3a-8499-4c08-afd4-da8ccf78980b"
        },
        "Hospitality & Tourism": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Hospitality%20and%20Tourism%20Management.png?alt=media&token=046f4125-d099-4b8f-929a-cc7c7ad29dcf"
        },
        "Humanities & Social Sciences": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Humanities%20%26%20Social%20Sciences.png?alt=media&token=decef3e6-892c-4173-8d86-8f58ed93cf0a"
        },
        "Law": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Law.png?alt=media&token=c10ecce1-fb45-4641-bc62-4f441053bfcf"
        },
        "Medicine": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Medicine.png?alt=media&token=99454dee-70d2-45c0-9337-133934a18ca5"
        },
        "Public Health": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Public%20Health.png?alt=media&token=b51b375e-06b9-451f-9090-d8801bd74506"
        },
        "Pure & Applied Sciences": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/pure%20and%20applied%20science.webp?alt=media&token=e69a7678-fdb8-4e6d-8008-1408c3b48786"
        },
        "Visual & Performing Art": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Visual%20and%20Performing%20Arts.png?alt=media&token=d5cca70a-44ac-4c6d-affa-b5ebe1ba612d"
        },
        "Confucius Institute": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Confucius%20Institute.png?alt=media&token=dd927ba4-4d33-4dfb-8b1f-133dcfaa36d2"
        },
        "Peace & Security Studies": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Peace%20and%20Security.png?alt=media&token=aa6361d5-92cb-42b3-bfe7-a976e7e12ece"
        },
        "Creative Arts, Film & Media Studies": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Film%20and%20Media%20studies.png?alt=media&token=2b5b1446-d97c-46a4-ba9b-1643da96be8c"
        },
        "Architecture": {
          imageSrc: "https://firebasestorage.googleapis.com/v0/b/green-books-21d43.appspot.com/o/Architecture.png?alt=media&token=0baa0b3e-8298-4974-828c-d51cacc544ca"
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
