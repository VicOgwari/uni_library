import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Document, Page } from 'react-pdf'; // react-pdf for rendering PDF documents
import { Tabs, Tab, Box } from '@mui/material'; // Material-UI for the tab navigation
import { pdfjs } from 'react-pdf';
import axios from 'axios';
import CommentsSection from './CommentsSection';
import ContributorsSection from './ContributorsSection';


// Set up worker src globally
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const DocumentViewer = () => {
  const { id } = useParams(); // Get document ID from the URL
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1); // Track current page number
  const [activeTab, setActiveTab] = useState(0); // 0 for Comments, 1 for Contributors
  let docResponse = null;
  let publisherResponse = null;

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
        publisherResponse = publisher.data;  
      } catch (error) {
        console.error('Error fetching user data:', error);
        if (error.message === 'No token found') {
          // navigate('/signin'); // If there's no token, redirect to sign in
        }
      } 
    };

    const fetchDocument = async () => {
      try {
        const response = await axios.get(`http://localhost:3500/api/documents/${id}`);
        docResponse = response.data;
        fetchUserData(docResponse.publisherId);
      } catch (error) {
        console.error('Error fetching document:', error);
      }

    };

    fetchDocument();
  }, [id]);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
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

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Document viewer on the left */}
      <div style={{ flex: '3', padding: '20px', overflowY: 'scroll' }}>
        <Document
          file={document ? document.fileUrl : `http://www.placeholderdocument.com/fix-this-later`} // API call to fetch the document
          onLoadSuccess={onDocumentLoadSuccess}
        >
          <Page pageNumber={pageNumber} />
        </Document>
        <p>Page {pageNumber} of {numPages}</p>
      </div>

      {/* Side panel on the right */}
      <div style={{ flex: '1', backgroundColor: '#f5f5f5', padding: '20px', borderLeft: '1px solid #ddd' }}>
        <Tabs value={activeTab} onChange={handleTabChange} indicatorColor="primary" textColor="primary">
          <Tab label="Comments" />
          <Tab label="Contributors" />
        </Tabs>

        {/* Conditional rendering based on active tab */}
        {activeTab === 0 && <CommentsSection scrollToPage={scrollToPage} />}
        {activeTab === 1 && <ContributorsSection docId={id} document={docResponse} user={publisherResponse}/>}
      </div>
    </div>
  );
};

export default DocumentViewer;
