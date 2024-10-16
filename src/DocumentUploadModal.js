import React, { useState } from 'react';

const DocumentUploadModal = ({ showModal, handleCloseModal, handleSubmit, fileIcons, schoolToIndexMap, departmentList, levels, selectedFiles, selectedSchool, fileDetails, currentIndex, handleSchoolChange, handleDepartmentChange, handleDescriptionChange, handleLevelChange, handleTestPaperChange, handleCourseContentChange, handlePrev, handleNext }) => {

  if (!showModal) return null; // If the modal is not open, return null
  
  return (
    <div className="modal">
      <div className="modal-content">
        <button className="close-button" onClick={handleCloseModal}>
          &times;
        </button>

        <div style={{ display: 'flex', flexDirection: 'row' }}>
          {selectedFiles.length > 1 && (
            <button
              type="button"
              className="scroll-button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              &lt;
            </button>
          )}

          <h1 style={{ color: 'black', width: '80vh', justifyContent: 'center' }}>
            {selectedFiles[currentIndex].name}
          </h1>

          {selectedFiles.length > 1 && (
            <button
              type="button"
              className="scroll-button"
              onClick={handleNext}
              disabled={currentIndex === selectedFiles.length - 1}
            >
              &gt;
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '25px' }}>
            <h3 htmlFor="school-select" style={{ color: 'white' }}>Select School:</h3>
            <p style={{ color: 'tomato' }}>Note: You can only publish in one school at a time. </p>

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
              <h3 htmlFor="department-select" style={{ color: 'white' }}>Select Department:</h3>
              <select
                id="department-select"
                value={fileDetails[currentIndex].department}
                onChange={handleDepartmentChange}
              >
                <option value="">-select a department-</option>
                {departmentList.map((department, index) => (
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
                  <h4 style={{ color: 'white' }}> Describe the Document </h4>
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
                    <h4>Document Type</h4>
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
  );
};

export default DocumentUploadModal;
