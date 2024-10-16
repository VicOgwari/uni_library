import React, { useState } from 'react';
import './Publisher.css';
import { GoogleLogin } from '@react-oauth/google';
import { googleLogout } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import Crud from '../Auth/Crud';
import axios from 'axios';

const Publisher = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [fileDetails, setFileDetails] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [checkToken, setCheckToken] = useState(false);
  const [isSignUp, setIsSignUp] = useState(true); // Toggle between Sign Up and Login


  const levels = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5', 'Masters', 'PhD'];
  const schools = {
    Business: ['A', 'B', 'C'],
    Engineering: ['D', 'E', 'F', 'G'],
    Medicine: [],
    Law: [],
    Economics: []
  };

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

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files).filter(file => Object.keys(fileIcons).includes(file.type))
    if(files.length > 0){
        setSelectedFiles(files)
        setFileDetails(files.map(() => ({
            school: '',
            department: '',
            description: '',
            levels: [],
            isTestPaper: false,
            isCourseContent: false,
            publisher: ''
        })))
        setCurrentIndex(0)
        setShowModal(true)
    }else{
        alert('Select a document (PDF or MS Office documents)')
    }
  }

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

  const handleGoogleLogin = async (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    
    try {
      // Send the Google credential to the backend for verification and user session creation
      const response = await axios.post('http://localhost:5000/auth/google', {
        credential: credentialResponse.credential,
      });

      if (response.data.success) {
        // Store the JWT token in localStorage or as a cookie (for simplicity, using localStorage here)
        localStorage.setItem('token', response.data.token);
        console.log('User signed in successfully:', decoded);
      } else {
        console.error('Failed to sign in');
      }
    } catch (error) {
      console.error('Error during sign-in:', error);
    }
  };

  const isLoggedIn = () => {
    const token = localStorage.getItem('token');
    if (!token) return false;
  
    // Optionally, you can verify the token on the backend
    return true;
  };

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
        // Handle error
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
                // onClick={() => document.getElementById('file-input').click()}
                onClick={openModal}
                >Start Publishing</button>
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
                    <i className="feature-icon fas fa-book"></i>
                    <p>Digitize Your Curriculum</p>
                </div>
                <div className="feature-box">
                    <i className="feature-icon fas fa-leaf"></i>
                    <p>Earn Carbon Footprints</p>
                </div>
                <div className="feature-box">
                    <i className="feature-icon fas fa-file-alt"></i>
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
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{isSignUp ? 'Sign Up' : 'Log In'}</h2>
              <span className="close-modal-btn" onClick={closeModal}>&times;</span>
            </div>

            <div className="modal-body">
              <form>
                <input type="email" placeholder="Email" required />
                <input type="password" placeholder="Password" required />
                
                {isSignUp && (
                  <input type="password" placeholder="Confirm Password" required />
                )}
                
                {checkToken && (
                  <p 
                  // onClick={() => setIsSignUp(!isSignUp)}
                   className="token-text"> Verification link sent to the email address provided above.
                  </p>
                )}
                
                <button type="submit" className="submit-btn" 
                // onClick={
                //   signUpUser({ email: 'user@example.com', password: 'password123', name: 'John Doe' })
                // }
                >
                  {isSignUp ? 'Sign Up' : 'Log In'}
                </button>
              </form>
              <p onClick={() => setIsSignUp(!isSignUp)} className="toggle-form">
                {isSignUp ? 'Already have an account? Log In' : "Don't have an account? Sign Up"}
              </p>
            </div>

            <GoogleLogin
                onSuccess={handleGoogleLogin} 
                onError={() => {console.log('Login Failed');}} 
            />

            {/* <button onClick={() => {googleLogout()}}> Sign out </button> */}

            <button
              onClick={handleTwitter}
              style={{
                backgroundColor: '#1DA1F2',  // Twitter's color
                color: 'white',
                padding: '10px 20px',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
               Sign in with Twitter
            </button>

          </div>
        </div>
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
            

            <form onSubmit={handleSubmit}>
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
        </div>
    );
};

export default Publisher;
