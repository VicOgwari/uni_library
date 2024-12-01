import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Tabs, Tab } from '@mui/material'; // Material-UI for the tab navigation
import axios from 'axios';
import CommentsSection from './CommentsSection';
import ContributorsSection from './ContributorsSection';

const DocumentViewer = ({ currentUser }) => {
  const { id } = useParams(); // Get document ID from the URL
  const [numPages, setNumPages] = useState(null);
  const [fileUrl, setFileUrl] = useState('');
  const [pageNumber, setPageNumber] = useState(1);
  const [activeTab, setActiveTab] = useState(0); // 0: Comments, 1: Contributors
  const [isSidePanelVisible, setIsSidePanelVisible] = useState(true);
  const [docResponse, setDocResponse] = useState(null);
  const [publisherResponse, setPublisherResponse] = useState(null);

  // Fetch document data
  useEffect(() => {
    if (!id) {
      console.error("Document ID is undefined or not provided in the URL.");
      return;
    }
  
    const fetchDocumentData = async () => {
      try {
        // Check session storage to prevent multiple increments
        const viewed = sessionStorage.getItem(`viewed-${id}`);
        if (!viewed) {
          // Increment views
          await fetch(`http://localhost:3500/api/documents/${id}/view`, { method: 'PATCH' });
          sessionStorage.setItem(`viewed-${id}`, "true"); // Mark as viewed
        }
  
        // Fetch document details
        const response = await axios.get(`http://localhost:3500/api/documents/${id}`);
        const documentData = response.data;
  
        if (!documentData || !documentData.fileUrl) {
          console.error("Invalid document data or missing file URL.");
          return;
        }
  
        setDocResponse(documentData);
        fetchPublisherData(documentData.publisherId); // Fetch publisher details
  
        // Load the file as a blob
        const fileResponse = await fetch(
          `http://localhost:3500/proxy?url=${encodeURIComponent(documentData.fileUrl)}`
        );
        const blob = await fileResponse.blob();
        const objectUrl = URL.createObjectURL(blob);
  
        setFileUrl(objectUrl);
      } catch (error) {
        console.error("Error fetching document data:", error);
      }
    };
  
    const fetchPublisherData = async (publisherId) => {
      try {
        const response = await axios.get(`http://localhost:5000/api/users/${publisherId}`);
        setPublisherResponse(response.data);
      } catch (error) {
        console.error("Error fetching publisher data:", error);
      }
    };
  
    fetchDocumentData();
  }, [id]);
  
  // Toggle side panel visibility
  const toggleSidePanel = () => setIsSidePanelVisible((prev) => !prev);

  // Handle tab switching
  const handleTabChange = (event, newValue) => setActiveTab(newValue);

  // Scroll to a specific page (triggered by comments)
  const scrollToPage = (page) => {
    if (page >= 1 && page <= numPages) {
      setPageNumber(page);
    }
  };

  // Inline styles
  const containerStyle = {
    display: 'flex',
    height: '100vh',
  };

  const viewerStyle = {
    flex: isSidePanelVisible ? '3' : '1',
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

  const toggleButtonStyle = {
    backgroundColor: '#007BFF',
    color: '#fff',
    marginBottom: '15px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    zIndex: 1000,
  };

  return (
    <div style={containerStyle}>
      {/* Toggle Button */}
      <div style={{ position: 'absolute', bottom: '10px', left: '10px', zIndex: 1000 }}>
        <button style={toggleButtonStyle} onClick={toggleSidePanel}>
          {isSidePanelVisible ? 'Full View' : 'Contributions'}
        </button>
        <button style={toggleButtonStyle}>Download</button>
      </div>

      {/* Document Viewer */}
      <div style={viewerStyle}>
      {fileUrl ? (
          <iframe
            src={`${fileUrl}#toolbar=0`}
            width="100%"
            height="100%"
            style={{ border: 'none' }}
            title="Document Viewer"
          />
        ) : (
          <p>Loading document...</p>
        )}
        <p>Page {pageNumber} of {numPages}</p>
      </div>

      {/* Side Panel */}
      <div style={sidePanelStyle}>
        <Tabs value={activeTab} onChange={handleTabChange} indicatorColor="primary" textColor="primary">
          <Tab label="Comments" />
          <Tab label="Contributors" />
        </Tabs>

        {activeTab === 0 && <CommentsSection scrollToPage={scrollToPage} documentId={id} />}
        {activeTab === 1 && <ContributorsSection docId={id} document={docResponse} user={currentUser} publisher={publisherResponse} />}
      </div>
    </div>
  );
};

export default DocumentViewer;
