import React, { useState, useEffect } from 'react';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { storage } from './friebaseConfig';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';


const VideoUploadModal = ({ showModal, handleCloseModal, videoFile, setUploadProgress }) => {
  const [selectedSchool, setSelectedSchool] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [year, setYear] = useState([]);
  const [semester, setSemester] = useState('');
  const [unitCode, setUnitCode] = useState('');
  const [unitTitle, setUnitTitle] = useState('');
  const [university, setUniversity] = useState('');
  const [uploading, setUploading] = useState(false); // New state for tracking upload progress


  // Retrieve the university from local storage on component mount
  useEffect(() => {
    const storedUniversity = localStorage.getItem('university');
    if (storedUniversity) {
      setUniversity(storedUniversity);
    }
  }, []);

  const schoolList = ["School of Engineering", "School of Medicine", "School of Law", "School of Business"];
  const departmentList = {
    "School of Engineering": ["Civil Engineering", "Electrical Engineering", "Mechanical Engineering"],
    "School of Medicine": ["Cardiology", "Neurology", "Pediatrics"],
    // Add other departments for other schools...
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check required fields
    if (!title || !selectedSchool || !selectedDepartment || !year.length || !semester || !description) {
      alert('Please fill all compulsory fields');
      return;
    }

    // Prevent double upload
    if (uploading) {
      alert('Upload in progress, please wait.');
      return;
    }

    // Set uploading state to true to prevent double-click
    setUploading(true);

    const videoData = {
      title,
      selectedSchool,
      selectedDepartment,
      year,
      semester,
      unitCode,
      unitTitle,
      description,
      university
    };

    try {
      await handleVideoSubmit(videoData);
      setUploading(false); // Re-enable upload button
      handleCloseModal(); 
    } catch (error) {
      console.error("Video upload failed:", error);
      setUploading(false); // Re-enable upload button if there's an error
    }
  };

  const handleVideoSubmit = async(videoData) => {
    const storageRef = ref(storage, `library-lecture-uploads/${videoData.title}-${Date.now()}`);
    const uploadTask = uploadBytesResumable(storageRef, videoFile);
    uploadTask.on(
      "state_changed",
      (snapshot) => {
        setUploading(true);
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
         // Update or Add the progress for the current file
        setUploadProgress((prevProgress) => {
        // Check if the file already exists
        const existingFile = prevProgress.find(({ fileName }) => fileName === videoData.title);

        if (existingFile) {
          // Update progress for the existing file
          return prevProgress.map((item) =>
            item.fileName === videoData.title
              ? { ...item, progress: Math.round(progress) }
              : item
          );
        } else {
          // Add new file progress
          return [...prevProgress, { fileName: videoData.title, progress: Math.round(progress) }];
        }
      });
    },
      (error) => {
        setUploading(false);
        console.error("Upload error:", error);
        alert(`Failed to upload ${videoData.title}`);
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          saveVidMetadataToMongoDB(videoData, downloadURL); 
          setUploading(false);
        } catch (error) {
          console.error(`Error fetching download URL for ${videoData.title}:`, error);
        }
      },
      
    );
  }

  const saveVidMetadataToMongoDB = async (vidData, downloadURL) => {
    // Create a JavaScript object to hold the data
    const token = localStorage.getItem('token');
    const decoded = jwtDecode(token);
    const userName = localStorage.getItem('userName');

    const metadata = {
      publisherId: decoded.userId,
      publisher: userName,
      title: vidData.title,
      semester: vidData.semester,
      description: vidData.description,
      levels: vidData.year,
      school: vidData.selectedSchool,
      department: vidData.selectedDepartment,
      fileUrl: downloadURL, 
      university: vidData.university || "",
      unitCode: vidData.unitCode || "",
      unitTitle: vidData.unitTitle || "",
      type: 'video',
      token
    };
  
    try {
      const response = await axios.post('http://localhost:3500/api/documents', metadata, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
  
      console.log("Metadata:", metadata);
  
      if (response.status === 200 || response.status === 201) {
        console.log(`${vidData.title} metadata saved successfully`);
        alert('Documents uploaded successfully');
        setSelectedSchool('');
        setSelectedDepartment('');
      } else {
        console.error(`Failed to save metadata for ${vidData.title}`);
      }
    } catch (error) {
      console.error(`Error saving metadata for ${vidData.title}:`, error);
    }
  };
  

  const handleYearChange = (yearValue) => {
    if (year.includes(yearValue)) {
      setYear(year.filter((y) => y !== yearValue)); // Remove year if already selected
    } else {
      setYear([...year, yearValue]); // Add year if not selected
    }
  };

  return (
    <>
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <button className="close-button" onClick={handleCloseModal}>
              &times;
            </button>

            <div style={{width: '100%', height: '200px', backgroundColor: 'black', justifyContent: 'center'}}>
            <video style={{width: '300px', height: '100%', justifyContent: 'center'}} className="publish-video" controls autoPlay loop >
                <source src={URL.createObjectURL(videoFile)} type="video/mp4" />
            </video>

            </div>

            <form onSubmit={handleSubmit}>
              {/* Compulsory Fields */}
              <div className="compulsory-section">

                <div className="form-group">
                  <h3 htmlFor="video-title">Video Title: *</h3>
                  <input
                    type="text"
                    id="video-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter video title"
                    required
                  />
                </div>

                <div className="form-group">
                  <h3 htmlFor="school-select">Select School: *</h3>
                  <select
                    id="school-select"
                    value={selectedSchool}
                    onChange={(e) => setSelectedSchool(e.target.value)}
                    required
                  >
                    <option value="">-select a school-</option>
                    {schoolList.map((school, index) => (
                      <option key={index} value={school}>
                        {school}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedSchool && (
                  <div className="form-group">
                    <h3 htmlFor="department-select">Select Department: *</h3>
                    <select
                      id="department-select"
                      value={selectedDepartment}
                      onChange={(e) => setSelectedDepartment(e.target.value)}
                      required
                    >
                      <option value="">-select a department-</option>
                      {departmentList[selectedSchool]?.map((department, index) => (
                        <option key={index} value={department}>
                          {department}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="document-level-section">
                  <h3 style={{marginLeft: '110px', 
                    display: 'flex', alignItems: 'center',
                    marginBottom: '1px'}}>Year of the Video Content: *</h3>
                  <div className="document-level-grid">
                    {[1, 2, 3, 4, 5].map((y) => (
                      <div key={y}>
                        <input
                          type="checkbox"
                          id={`year${y}`}
                          value={y}
                          checked={year.includes(y)}
                          onChange={() => handleYearChange(y)}
                        />
                        <label htmlFor={`year${y}`}>Year {y}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <h3>Semester: *</h3>
                  <select
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    required
                  >
                    <option value="">-select a semester-</option>
                    {[1, 2, 3].map((s) => (
                      <option key={s} value={s}>
                        Semester {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <h3 htmlFor="description">Brief Description: *</h3>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter a brief description of the video"
                    required
                  ></textarea>
                </div>
              </div>

              {/* Optional Fields */}
              <div className="optional-section">
                <h3>Optional Details</h3>

                <div className="form-group">
                  <h3 htmlFor="unit-code">Unit Code:</h3>
                  <input
                    type="text"
                    id="unit-code"
                    value={unitCode}
                    onChange={(e) => setUnitCode(e.target.value)}
                    placeholder="Enter unit code"
                  />
                </div>

                <div className="form-group">
                  <h3 htmlFor="unit-title">Unit Title:</h3>
                  <input
                    type="text"
                    id="unit-title"
                    value={unitTitle}
                    onChange={(e) => setUnitTitle(e.target.value)}
                    placeholder="Enter unit title"
                  />
                </div>

                <div className="form-group">
                  <h3 htmlFor="university">University:</h3>
                  <input
                    type="text"
                    id="university"
                    value={university}
                    disabled
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" disabled={uploading}>
                  {uploading ? "Uploading..." : "Upload"}
                </button>
                
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default VideoUploadModal;
