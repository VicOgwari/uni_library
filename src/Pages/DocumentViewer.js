import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import "react-pdf/dist/Page/AnnotationLayer.css";import { Tabs, Tab, Box } from '@mui/material'; // Material-UI for the tab navigation
import axios from 'axios';
import CommentsSection from './CommentsSection';
import ContributorsSection from './ContributorsSection';



const DocumentViewer = ({currentUser}) => {
  const { id } = useParams(); // Get document ID from the URL
  const [numPages, setNumPages] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [pageNumber, setPageNumber] = useState(1); // Track current page number
  const [activeTab, setActiveTab] = useState(0); // 0 for Comments, 1 for Contributors
  const [isSidePanelVisible, setIsSidePanelVisible] = useState(true);
  const [docResponse, setDocResponse] = useState();
  const [publisherResponse, setPublisherResponse] = useState();

  // useEffect(() => {
  //   // Fetch document data based on the documentId
  //   const fetchDocument = async () => {
  //     const response = await fetch(`/api/documents/${id}`);
  //     const data = await response.json();
  //     setDocument(data);
  //   };

  //   // Fetch current user data (from localStorage or API)
  //   const currentUser = JSON.parse(localStorage.getItem('user'));
  //   setUser(currentUser);

  //   fetchDocument();
  // }, [id]);


  useEffect(() => {
    const fetchUserData = async (userId) => {
      try {
        const publisher = await axios.get(`http://localhost:5000/api/users/${userId}`);
        setPublisherResponse(publisher.data);  
        console.log(publisher);


      } catch (error) {
        console.error('Error fetching user data:', error);
        if (error.message === 'No token found') {
          // navigate('/signin'); // If there's no token, redirect to sign in
        }
      } 
      console.log(publisherResponse);

    };

    const fetchDocument = async () => {
      try {
        const response = await axios.get(`http://localhost:3500/api/documents/${id}`);
        const docResponse = response.data; // Store the response data
        
        if (docResponse && docResponse.fileUrl) {
          // Fetch the file as a blob from the fileUrl
          setDocResponse(docResponse);
          fetchUserData(docResponse.publisherId);

          const fileResponse = await fetch(`http://localhost:3500/proxy?url=${encodeURIComponent(docResponse.fileUrl)}`);
          const blob = await fileResponse.blob();
    
          // Create an object URL for the blob
          const objectUrl = URL.createObjectURL(blob);
          
          setFileUrl(objectUrl ? objectUrl : `http://www.placeholderdocument.com/fix-this-later`);

        } else {
          console.error("Invalid document response or fileUrl not found.");
        }
      } catch (error) {
        console.error('Error fetching document:', error);
      }
    };

    

    fetchDocument();

  }, [id]);


  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

const toggleSidePanel = () => {
    setIsSidePanelVisible(!isSidePanelVisible);
  };

  // Switch tab between Comments and Contributors
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  // Function to scroll to a specific page if a comment refers to it
  const scrollToPage = (page) => {
    if (page >= 1 && page <= numPages) {
      setPageNumber(page);
    }
  };

  const containerStyle = {
    display: 'flex',
    height: '100vh',
  
  };

  const viewerStyle = {
    flex: isSidePanelVisible ? '4' : '1', // Adjust width when the panel is hidden
    transition: 'flex 0.3s ease',
    padding: '0px',
  };

  const sidePanelStyle = {
    flex: '1',
    backgroundColor: '#f5f5f5',
    padding: '20px',
    borderLeft: '1px solid #ddd',
    display: isSidePanelVisible ? 'block' : 'none',
    transition: 'display 0.3s ease',
  };

  const divStyle = {
    display: 'flex',
    flexDirection: 'column',
    position: 'absolute',
    bottom: '10px',
    left: '1px',
    padding: '5px 10px',
    alignItems: 'center',
    backgroundColor: '#f5f5f5'
  }
  const toggleButtonStyle = {
    backgroundColor: '#007BFF',
    color: '#fff',
    marginBottom: '15px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    zIndex: 1000, // Ensure button appears above other elements
  };


  return (
    <div style={containerStyle}>
    {/* Toggle Button */}
    <div style={divStyle}>
      <button style={toggleButtonStyle} onClick={toggleSidePanel}>
        {isSidePanelVisible ? 'Full view' : 'Contributions'}
      </button>
      <button style={toggleButtonStyle}>
        Download
      </button>
    </div>

    {/* Document Viewer */}
    <div style={viewerStyle}>
      <iframe
        src={`${fileUrl}#toolbar=0`}
        width="100%"
        height="100%"
        style={{ width: '100%', height: '100%' }}
        title="Embedded PDF Viewer, non-downloadable PDF"
      ></iframe>
      <p>Page {pageNumber} of {numPages}</p>
    </div>

    {/* Side Panel */}
    <div style={sidePanelStyle}>
      <Tabs value={activeTab} onChange={handleTabChange} indicatorColor="primary" textColor="primary">
        <Tab label="Comments" />
        <Tab label="Contributors" />
      </Tabs>

      {/* Conditional rendering based on active tab */}
      {activeTab === 0 && <CommentsSection scrollToPage={scrollToPage} />}
      {activeTab === 1 && <ContributorsSection docId={id} document={docResponse} user={currentUser} publisher={publisherResponse} />}
    </div>
  </div>
  );
};

export default DocumentViewer;
