import React, { useState, useEffect } from 'react';
import './Publisher.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBook, faFileAlt, faLeaf } from '@fortawesome/free-solid-svg-icons';
import { jwtDecode } from "jwt-decode";
import Crud from '../Auth/Crud';
import axios from 'axios';
import SignIn from '../Auth/SignIn';
import ProgressBar from '../ProgressBar';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { storage } from '../friebaseConfig';

const Publisher = () => {
  const [fileDetails, setFileDetails] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [userId, setUserId] = useState('');
  const [selectedSchool, setSelectedSchool] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [checkToken, setCheckToken] = useState(false);
  const [isSignUp, setIsSignUp] = useState(true); // Toggle between Sign Up and Login
  const [isSignedIn, setSignedIn] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState([]); // Array of selected files
  const [uploadProgress, setUploadProgress] = useState([]); // Array to store progress for each file
  const [completedFiles, setCompletedFiles] = useState([]); // Track dismissed files

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setSignedIn(true)
      const decoded = jwtDecode(token);
      setUserId(decoded.userId);
    }
  }, [])


  

  const levels = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5', 'Masters', 'PhD'];

  const schoolToIndexMap = {
    "Agriculture & Enterprise Development": 0,
    "Applied Human Sciences": 1,
    "Business": 2,
    "Economics": 3,
    "Education": 4,
    "Engineering & Technology": 5,
    "Environmental Studies": 6,
    "Hospitality & Tourism": 7,
    "Humanities & Social Sciences": 8,
    "Law": 9,
    "Medicine": 10,
    "Public Health": 11,
    "Pure & Applied Sciences": 12,
    "Visual & Performing Art": 13,
    "Confucius Institute": 14,
    "Peace & Security Studies": 15,
    "Creative Arts, Film & Media Studies": 16,
    "Architecture": 17
  };

  const [departments] = useState([
    ["Agribusiness management & trade", "Agricultural resource management", "Agricultural science & technology"],
    ["Community resource management & extension", "Fashion design & marketing", "Food, nutrition & dietetics", "Recreation management & exercise science", "Physical and health education"],
    ["Management science", "Accounting & finance", "Business administration"],
    ["Applied economics", "Econometrics & statistics", "Economic theory"],
    ["Educational foundations", "Early childhood studies", "Educational communication & technology", "Education management, policy & curriculum studies", "Educational psychology", "Library & information science", "Special needs education"],
    ["Civil engineering", "Electrical & electronics engineering", "Mechanical engineering", "Energy technology", "Gas & petroleum engineering", "Computing & information technology"],
    ["Environmental education", "Environmental planning & development", "Environmental science", "Environmental studies & community development"],
    ["Hospitality management", "Tourism management"],
    ["English & linguistics", "Foreign Languages", "Literature", "Psychology", "Sociology", "Philosophy & religious studies", "History, archaeology & political studies", "Gender & development studies", "Geography", "Swahili & African languages", "Public policy & administration"],
    ["Private law", "Public law", "Criminal law", "Constitutional law", "Civil law", "Administrative law"],
    ["Human anatomy", "Medical physiology", "Medicine, therapeutics, dermatology & psychiatry", "Obstetrics & gynecology", "Paediatrics & child health", "Pathology", "Surgery & orthopaedics", "Nursing sciences", "Pharmacy & complementary(Alternative medicine)", "Medical laboratory science"],
    ["Health management & informatics", "Environmental & occupational health", "Community health", "Mental health"],
    ["Biochemistry & biotechnology", "Chemistry", "Physics", "Microbiology", "Mathematics", "Statistics & actuarial science", "Plant science(Botany)", "Zoology science"],
    ["Music & dance", "Fine art & design", "Theatre arts & film technology"],
    [],
    [],
    ["Film & theatre arts", "Communication & media studies"],
    ["Architecture & interior design", "Construction & real estate management", "Urban & environmental planning"],
    []
]);

  const departmentList = departments[schoolToIndexMap[selectedSchool]] || [];

  const fileIcons = {
    'application/pdf': 'pdf-icon.png',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx-icon.png',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx-icon.png',
    'application/vnd.ms-powerpoint': 'pptx-icon.png'
  };
  

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleTwitter = () => {
    window.location.href = '/twitter/oauth2';
    }

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files).filter(file =>
      Object.keys(fileIcons).includes(file.type)
    );
  
    if (files.length > 0) {
      const updatedFileDetails = await Promise.all(files.map(async (file) => {
        const hash = await calculateFileHash(file); // Calculate file hash
        return {
          description: '',
          levels: [],
          isTestPaper: false,
          isCourseContent: false,
          fileHash: hash // Store file hash
        };
      }));
  
      setSelectedFiles(files);
      setUploadProgress([]); // Reset progress on new selection
      setFileDetails(updatedFileDetails); // Set file details with hashes included
      setCurrentIndex(0); // Reset to first file
      setShowModal(true);
    } else {
      alert('Only PDF and MS Office documents are allowed.');
    }
  };

  const handleLevelChange = (e) => {
    const {value, checked} = e.target
    const updatedFileDetails = [...fileDetails]
    if(checked){
        updatedFileDetails[currentIndex].levels.push(value)
    }else{
        updatedFileDetails[currentIndex].levels =
            updatedFileDetails[currentIndex].levels.filter(level => level !== value)
    }
    setFileDetails(updatedFileDetails)
  }

    const handleDescriptionChange = (e) => {
    const updatedFileDetails = [...fileDetails]
    updatedFileDetails[currentIndex].description = e.target.value
    setFileDetails(updatedFileDetails)
  }

    const handleTestPaperChange = (e) => {
    const updatedFileDetails = [...fileDetails]
    updatedFileDetails[currentIndex].isTestPaper = e.target.checked
    if(e.target.checked){
        updatedFileDetails[currentIndex].isCourseContent = false
    }
    setFileDetails(updatedFileDetails)
  }

    const handleCourseContentChange = (e) => {
    const updatedFileDetails = [...fileDetails]
    updatedFileDetails[currentIndex].isCourseContent = e.target.checked
    if(e.target.checked){
        updatedFileDetails[currentIndex].isTestPaper = false
    }
    setFileDetails(updatedFileDetails)
  }

  const handleFileSelection = () => {
    document.getElementById('file-input').click()
    alert('Remember to read the whole page.')
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedFiles.length === 0 || !selectedSchool || !selectedDepartment) {
      alert('School or department details missing.');
      return;
    }

    if(fileDetails[currentIndex].description === "" || fileDetails[currentIndex].levels.length === 0){
      alert('Fill in all sections.')
      return;
    }

    const formData = new FormData();
    selectedFiles.forEach((file, index) => {
      formData.append('file-input', file);
      formData.append(`description`, fileDetails[index].description);
      formData.append(`levels`, fileDetails[index].levels);
      formData.append(`isTestPaper`, fileDetails[index].isTestPaper);
      formData.append(`isCourseContent`, fileDetails[index].isCourseContent);
      formData.append(`school`, selectedSchool);
      formData.append(`department`, selectedDepartment);
    });
    
    try {
      // const response = await fetch('/api/upload', {
      //   method: 'POST',
      //   body: formData
      // });

      const response = await Crud.post('/api/upload', formData)
      console.log([...formData])

      if (response.ok) {
        alert('Documents uploaded successfully');
        setSelectedFiles([]);
        setFileDetails([]);
        setSelectedSchool('');
        setSelectedDepartment('');
        setShowModal(false);
      } else {
        alert('Failed to upload documents');
      }
    } catch (error) {
      console.log('Error uploading documents:', error);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false)
    setSelectedFiles([])
    setFileDetails([])
    setSelectedSchool('')
    setSelectedDepartment('')
  }

  const handleSchoolChange = (e) => {
    const updatedFileDetails = [...fileDetails]
    const school = e.target.value
    updatedFileDetails[currentIndex].school = school
    setSelectedSchool(school)
    setSelectedDepartment('') // Reset department when school changes
  }

  const handleDepartmentChange = (e) => {
    setSelectedDepartment(e.target.value)
    const updatedFileDetails = [...fileDetails]
    updatedFileDetails[currentIndex].department = e.target.value
  }

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0))
  }

  const handleNext = () => {
    setCurrentIndex((prevIndex) => Math.min(prevIndex + 1, selectedFiles.length - 1))
  }

  const handleUpload = (e) => {
    e.preventDefault();
    if (selectedFiles.length === 0 || !selectedSchool || !selectedDepartment) {
      alert('Please select a school and a department.');
      return;
    }

    if(fileDetails[currentIndex].description === "" || fileDetails[currentIndex].levels.length === 0){
      alert('Fill in all sections.')
      return;
    }

    selectedFiles.forEach((file, index) => {
    const { fileHash } = fileDetails[index];
      // Function to check MongoDB for existing files with the same hash
    const checkDuplicate = async () => {
      const response = await fetch(`http://localhost:3500/api/check-duplicate?fileHash=${fileHash}`);
      if (!response.ok) {
        const errorText = await response.text(); // Get the response as text
        console.error('Error fetching duplicate check:', errorText);
        throw new Error('Failed to check for duplicates');
      }
      
      console.log('Res:', response);
      const isDuplicate = await response.json();
      return isDuplicate;
    };

    checkDuplicate().then(isDuplicate => {
      if (!isDuplicate) {
        // Proceed with upload if no duplicate is found
        // Create a reference for the file inside "library-documents"
        //const fileRef = ref(documentStorage, `library-documents/${file.name}`);
        const storageRef = ref(storage, `library-document-uploads/${file.name}-${Date.now()}`);
        const uploadTask = uploadBytesResumable(storageRef, file);
    
        uploadTask.on(
          "state_changed",
          (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            setUploadProgress((prevProgress) => {
              const updatedProgress = [...prevProgress];
              updatedProgress[index] = { fileName: file.name, progress: Math.round(progress) };
              return updatedProgress;
            });
          },
          (error) => {
            console.error("Upload error:", error);
            alert(`Failed to upload ${file.name}`);
          },
          async () => {
            try {
              const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
              saveMetadataToMongoDB(file, index, downloadURL, fileHash); // Save metadata once file is uploaded
            } catch (error) {
              console.error(`Error fetching download URL for ${file.name}:`, error);
            }
          },
          
        );
      } else {
        console.log(`Duplicate file detected for ${file.name}, skipping upload.`);
      }
    });
      


    });
  };

  const handleDismiss = (fileName) => {
    setCompletedFiles((prev) => [...prev, fileName]);
  };
  
  const saveMetadataToMongoDB = async (file, index, downloadURL, fileHash) => {
    const formData = new FormData();
    formData.append('files', file);
    formData.append('title', file.name);
    formData.append('publisherId', userId);
    formData.append('fileHash', fileHash);
    formData.append('description', fileDetails[index].description);
    formData.append('levels', fileDetails[index].levels);
    formData.append('isTestPaper', fileDetails[index].isTestPaper);
    formData.append('isCourseContent', fileDetails[index].isCourseContent);
    formData.append('school', selectedSchool);
    formData.append('department', selectedDepartment);
    formData.append('fileUrl', downloadURL); // Store download URL for later access
  
    try {
      const response = await fetch('/api/documents', {
        method: 'POST',
        body: formData
      });
  
      if (response.ok) {
        console.log(`${file.name} metadata saved successfully`);
        alert('Documents uploaded successfully');
        setSelectedFiles([]);
        setFileDetails([]);
        setSelectedSchool('');
        setSelectedDepartment('');
        setShowModal(false);
      } else {
        console.error(`Failed to save metadata for ${file.name}`);
      }
    } catch (error) {
      console.error(`Error saving metadata for ${file.name}:`, error);
    }
  };
  
  
  const calculateFileHash = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  };
 

  // Regular expression for email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// const handleSubmitSignUp = (e) => {
//   e.preventDefault();

//   if (!emailRegex.test(email)) {
//     console.error("Invalid email format.");
//     alert("Invalid email format.")
//     return;
//   }

//   if (isSignUp && password !== confirmPassword) {
//     console.error("Passwords do not match.");
//     alert("Passwords do not match.");
//     return;
//   }

//   const userData = { email, password, name: 'John Doe' };
//   signUpUser(userData);
// };

const signUpUser = async (userData) => {
  try {
    const response = await fetch('/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    const result = await response.json();
    if (response.ok) {
      setCheckToken(true);
      console.log(result.message);
    } else {
      console.error(result.message);
    }
  } catch (error) {
    console.error('Error during sign-up:', error);
  }
};
 
  

    return (
        <div className="publisher-container">
            <div className="publisher-overlay">
                <h1 className="publisher-title">Become a Publisher on Green Books</h1>
                <p className="publisher-text">
                    Help digitize the university curriculum by publishing lecture notes, course materials, 
                    and research papers. Your contributions will not only support the learning of future students and researchers but also help in the global effort of forest conservation.
                </p>
                <button className="publish-button" 
                onClick={isSignedIn ? () => document.getElementById('file-input').click() : openModal}
                >Select your documents</button>
                <input
                    id='file-input'
                    style={{display: 'none'}}
                    accept='.pdf, .pptx, .ppt, .xlsx, .xls, .docx, .doc'
                    type='file'
                    multiple
                    onChange={handleFileChange}
                />
            </div>

            <div className="publisher-features">
                <div className="feature-box">
                    <FontAwesomeIcon icon={faBook} className='feature-icon' />
                    <p>Digitize Your Curriculum</p>
                </div>
                <div className="feature-box">
                    <FontAwesomeIcon icon={faLeaf} className='feature-icon' />
                    <p>Earn Carbon Footprints</p>
                </div>
                <div className="feature-box">
                    <FontAwesomeIcon icon={faFileAlt} className='feature-icon' />
                    <p>Preserve Knowledge</p>
                </div>
            </div>

            <section className="manuscript-section">
                <h2>Original Documents</h2>
                <p className="manuscript-text">
                    Take comprehensive personal notes during your lecture sessions. At the end of the semester, scan and publish your complete manuscript to create original documents that you fully own the rights to. By contributing these "Original Documents," you not only assist others in their studies but also help protect forests by reducing paper use.
                </p>
            </section>

            <div className="publisher-footer">
                <h2>Let your imagination soar!</h2>
                <p>This section is dedicated to creative writing. 
                  Literature is a major key in any strong civilization and 
                  we see it fit to encourage creative writing by providing you with a white canvas for you to paint with
                  perspective, from scratch. You may not know what you are capable of :)  </p>
                  
                <button className="contribute-button">Begin</button>
            </div>

            <video className="publisher-background-video" autoPlay loop muted>
                <source src="your-background-video.mp4" type="video/mp4" />
            </video>

            <input 
        id="file-input" 
        type="file" 
        style={{ display: 'none' }} 
        accept=".pdf, .docx, .xlsx, .pptx"
        multiple
        onChange={handleFileChange} 
      />

      {isModalOpen && (
        <SignIn/>
      )}

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <button className="close-button" onClick={handleCloseModal}>
              &times;
            </button>

        <div style={{display: 'flex', flexDirection: 'row'}}>
            {
            selectedFiles.length > 1 && (
                  <button 
                    type="button" 
                    className="scroll-button" 
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                  >
                    &lt;
                  </button>
                )
            }

            <h1 style={{color: 'black', width: '80vh', justifyContent: 'center'}}>{selectedFiles[currentIndex].name}</h1>

            {
            selectedFiles.length > 1 && (
                  <button 
                    type="button" 
                    className="scroll-button" 
                    onClick={handleNext}
                    disabled={currentIndex === selectedFiles.length - 1}
                  >
                    &gt;
                  </button>
                )
            }
        </div>
            

            <form onSubmit={handleUpload}>
              <div className="form-group" style={{marginBottom: '25px'}}>
                <h3 htmlFor="school-select" style={{color: 'white'}}>Select School:</h3>
                <p style={{color: 'tomato'}}>Note: You can only publish in one school at a time. </p>

                <select 
                  id="school-select"
                  value={selectedSchool}
                  onChange={handleSchoolChange}
                >
                  <option value="">-select a school-</option>
                  {Object.keys(schoolToIndexMap).map((school, index) => (
                    <option key={index} value={school}>{school}</option>
                  ))}
                </select>
                </div>

              {selectedSchool && (
                <div className="form-group">
                  <h3 htmlFor="department-select" style={{color: 'white'}}>Select Department:</h3>
                  <select 
                    id="department-select"
                    value={fileDetails[currentIndex].department}
                    onChange={handleDepartmentChange}
                  >
                    <option value="">-select a department-</option>
                    {
                        departmentList.map((department, index) => (
                      <option key={index} value={department}>{department}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="document-display">
                

                <div className="document-preview">
                  {selectedFiles.length > 0 && (
                    <>
                      <img 
                        src={fileIcons[selectedFiles[currentIndex].type]} 
                        alt="icon" 
                        className="document-icon"
                      />
                        <h4 style={{color: 'white'}}> Describe the Document </h4>
                      <div>
                        <textarea
                          placeholder="Enter document description"
                          value={fileDetails[currentIndex]?.description || ''}
                          onChange={handleDescriptionChange}
                        />
                      </div>

                      <div className="document-level-section">
                        <h4>Select Document Level</h4>
                        <div className="document-level-grid">
                          {levels.map((level, index) => (
                            <div key={index}>
                              <input 
                                type="checkbox" 
                                id={level} 
                                value={level}
                                checked={fileDetails[currentIndex]?.levels.includes(level) || false}
                                onChange={handleLevelChange}
                              />
                              <label htmlFor={level}>{level}</label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="document-type-section">
                      <div style={{display: 'flex', flexDirection: 'row'}}>
            {
                    selectedFiles.length > 1 && (
                        <button 
                            type="button" 
                            className="scroll-button" 
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                        >
                            &lt;
                        </button>
                        )
                    }

                    <div style={{width: '65vh'}}>
                    <h4 style={{marginBottom: '10px'}}>Document Type</h4>
                        <div>
                          <input 
                            type="checkbox" 
                            id="test-paper" 
                            checked={fileDetails[currentIndex]?.isTestPaper || false}
                            onChange={handleTestPaperChange}
                          />
                          <label htmlFor="test-paper">Past Test Paper</label>
                        </div>
                        <div>
                          <input 
                            type="checkbox" 
                            id="course-content" 
                            checked={fileDetails[currentIndex]?.isCourseContent || false}
                            onChange={handleCourseContentChange}
                          />
                          <label htmlFor="course-content">Course Content</label>
                        </div>
                    </div>

                    {
                    selectedFiles.length > 1 && (
                        <button 
                            type="button" 
                            className="scroll-button" 
                            onClick={handleNext}
                            disabled={currentIndex === selectedFiles.length - 1}
                        >
                            &gt;
                        </button>
                        )
                    }
                </div>
                        
                      </div>
                    </>
                  )}
                </div>

               
              </div>

              <div className="modal-actions">
                <button type="submit">Upload</button>
                <button onClick={handleCloseModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {uploadProgress
        .filter(({ fileName }) => !completedFiles.includes(fileName)) // Show only files not dismissed
        .map(({ fileName, progress }, index) => (
          <ProgressBar
            key={fileName}
            fileName={fileName}
            progress={progress}
            onDismiss={() => handleDismiss(fileName)}
          />
      ))}

        </div>
    );
};

export default Publisher;
