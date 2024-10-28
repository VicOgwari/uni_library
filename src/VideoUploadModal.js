import React, { useState, useEffect } from 'react';
import './VideoUploadModal.css'

const VideoUploadModal = ({ showModal, handleCloseModal, handleVideoSubmit }) => {
  const [selectedSchool, setSelectedSchool] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [year, setYear] = useState([]);
  const [semester, setSemester] = useState('');
  const [unitCode, setUnitCode] = useState('');
  const [unitTitle, setUnitTitle] = useState('');
  const [university, setUniversity] = useState('');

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

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate compulsory fields
    if (!title || !selectedSchool || !selectedDepartment || !year.length || !semester || !description) {
      alert('Please fill all compulsory fields');
      return;
    }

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

    // Submit video details (to be handled by parent component)
    handleVideoSubmit(videoData);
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

            <h2 style={{ color: 'black', textAlign: 'center' }}>Upload Video Lecture</h2>

            <form onSubmit={handleSubmit}>
              {/* Compulsory Fields */}
              <div className="compulsory-section">
                <h3>Compulsory Details</h3>

                <div className="form-group">
                  <label htmlFor="video-title">Video Title:</label>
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
                  <label htmlFor="school-select">Select School:</label>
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
                    <label htmlFor="department-select">Select Department:</label>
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

                <div className="form-group">
                  <label>Year of the Video Content:</label>
                  <div className="year-checkboxes">
                    {[1, 2, 3, 4, 5].map((y) => (
                      <div key={y}>
                        <input
                          type="checkbox"
                          id={`year${y}`}
                          value={y}
                          checked={year.includes(y)}
                          onChange={() => handleYearChange(y)}
                          required
                        />
                        <label htmlFor={`year${y}`}>Year {y}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Semester:</label>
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
                  <label htmlFor="description">Brief Description:</label>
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
                  <label htmlFor="unit-code">Unit Code:</label>
                  <input
                    type="text"
                    id="unit-code"
                    value={unitCode}
                    onChange={(e) => setUnitCode(e.target.value)}
                    placeholder="Enter unit code"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="unit-title">Unit Title:</label>
                  <input
                    type="text"
                    id="unit-title"
                    value={unitTitle}
                    onChange={(e) => setUnitTitle(e.target.value)}
                    placeholder="Enter unit title"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="university">University:</label>
                  <input
                    type="text"
                    id="university"
                    value={university}
                    disabled
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="submit">Upload</button>
                <button type="button" onClick={handleCloseModal}>
                  Cancel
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
