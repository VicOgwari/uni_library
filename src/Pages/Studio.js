import React, { useState } from 'react';
import Modal from 'react-modal';
import { useNavigate } from 'react-router-dom';
import UploadModal from '../UploadModal';
import './Studio.css'

const Studio = () => {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [lectureTitle, setLectureTitle] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [convertedFile, setConvertedFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
  
    const handleFileChange = async (event) => {
      const file = event.target.files[0];
      setSelectedFile(file);
      if (file.type === 'application/pdf') {
        setModalIsOpen(true);
      } else {
        setIsLoading(true);
        const converted = await convertToPDF(file);
        setConvertedFile(converted);
        setIsLoading(false);
        setModalIsOpen(true);
      }
    };
  
    const convertToPDF = async (file) => {
      const formData = new FormData();
      formData.append('file', file);
    
      try {
        const response = await fetch('/api/convert-to-pdf', {
            method: 'POST',
            body: formData
          });
        
        if (!response.ok) {
            throw new Error('Error converting file');
        }

        const blob = await response.blob();
        return new File([blob], 'converted.pdf', { type: 'application/pdf' });

      } catch (error) {
        console.log(`Error: ${error.message}`)
      }
    };
  
    const handleSubmitTitle = (title) => {
      setLectureTitle(title);
      setModalIsOpen(false);
      navigate(`/lecture/${title}`, { state: { file: convertedFile || selectedFile, title } });
    };

    return (
        <div className="studio-container">
            {/* Optional: Background Video */}
            {/* <video className="studio-background-video" autoPlay muted loop>
                <source src="path_to_your_video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video> */}

            <div className="studio-overlay">
                <h1 className="studio-title">Welcome to the Lecture Studio</h1>
                <p className="studio-text">
                    Create high-quality lectures with audio, video, and screen sharing. Start your recording journey now.
                </p>
                <button className="begin-button" 
                onClick={() => document.getElementById('fileInput').click()}>Begin Here</button>
            </div>

            <div className="studio-features">
                <div className="feature-box">
                    <i className="fas fa-video feature-icon"></i>
                    <p>Capture Screen &amp; Camera</p>
                </div>
                <div className="feature-box">
                    <i className="fas fa-file-alt feature-icon"></i>
                    <p>Document Viewer</p>
                </div>
                <div className="feature-box">
                    <i className="fas fa-microphone-alt feature-icon"></i>
                    <p>High-Quality Audio</p>
                </div>
            </div>

            {/* Additional Content Sections */}
            <div className="studio-description">
                <h2>Our Vision</h2>
                <p>
                    The Lecture Studio is designed to empower educators and content creators to deliver comprehensive and accessible lectures. Whether you're teaching a full course or a single lecture, our tools help you break down complex documents into manageable segments, creating a seamless learning experience for your students.
                </p>
            </div>

            <div className="studio-how-it-works">
                <h2>How It Works</h2>
                <div className="how-it-works-steps">
                    <div className="step">
                        <h3>1. Segment Your Content</h3>
                        <p>
                            Divide your course materials into smaller, focused segments. Each segment can be transformed into individual lectures, making it easier for students to digest and revisit specific topics.
                        </p>
                    </div>
                    <div className="step">
                        <h3>2. Create Playlists</h3>
                        <p>
                            Organize your segmented lectures into playlists. This allows you to structure your course in a logical flow, guiding students through the learning process step-by-step.
                        </p>
                    </div>
                    <div className="step">
                        <h3>3. Record & Publish</h3>
                        <p>
                            Use our recording tools to capture audio and video, integrate your documents seamlessly, and publish your lectures for students to access anytime, anywhere.
                        </p>
                    </div>
                </div>
            </div>

            <div className="studio-accessibility">
                <h2>Accessible Anytime, Anywhere</h2>
                <p>
                    Traditional classrooms require both the lecturer and students to be present simultaneously. Our Lecture Studio removes these barriers by allowing lectures to be accessed on-demand. Whether you're in a different time zone or balancing a busy schedule, your students can learn at their own pace without being tied to specific class times.
                </p>
            </div>

            <div className="studio-call-to-action">
                <h2>Join the Future of Learning</h2>
                <p>
                    Transform your teaching experience and provide your students with flexible, high-quality educational resources. Start creating your lectures today and make learning accessible to everyone.
                </p>
                <button className="begin-button" onClick={() => document.getElementById('fileInput').click()}>Begin Here</button>
            </div>

        <input 
            id="fileInput" 
            type="file" 
            accept=".pdf, .doc, .docx" 
            style={{ display: 'none' }} 
            onChange={handleFileChange}
        />
        {isLoading && <p>Converting document, please wait...</p>}
        <UploadModal 
            isOpen={modalIsOpen} 
            onRequestClose={() => setModalIsOpen(false)} 
            onSubmit={handleSubmitTitle}
        />
        </div>
    );
};

export default Studio;
