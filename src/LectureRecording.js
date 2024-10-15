import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const LectureRecorder = () => {
  const { state } = useLocation();
  const { file, title: lectureTitle } = state || {};
  
  const [isRecording, setIsRecording] = useState(false);
  const [recordedChunks, setRecordedChunks] = useState([]);
  const [includeCamera, setIncludeCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [videoReady, setVideoReady] = useState(false);
  const mediaRecorderRef = useRef(null);
  const videoRef = useRef(null);
  const [pdfUrl, setPdfUrl] = useState(null);

  useEffect(() => {
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPdfUrl(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [file]);

  const handleStartRecording = async () => {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false,
      });

      const audioStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      let combinedStream = new MediaStream([
        ...screenStream.getTracks(),
        ...audioStream.getTracks(),
      ]);

      if (includeCamera) {
        const cameraStream = await navigator.mediaDevices.getUserMedia({ video: true });
        setCameraStream(cameraStream);
        if (videoRef.current) {
          videoRef.current.srcObject = cameraStream;
        }

        combinedStream = new MediaStream([
          ...screenStream.getTracks(),
          ...cameraStream.getTracks(),
          ...audioStream.getTracks(),
        ]);
      }

      setRecordedChunks([]);

      const mediaRecorder = new MediaRecorder(combinedStream, {
        mimeType: 'video/webm',
      });

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          setRecordedChunks((prev) => [...prev, event.data]);
        }
      };

      mediaRecorder.onstop = () => {
        setVideoReady(true);
      };

      mediaRecorder.start();
      setIsRecording(true);
      mediaRecorderRef.current = mediaRecorder;
      setVideoReady(false);

    } catch (err) {
      console.error('Error capturing media:', err);
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);

      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        setCameraStream(null);
      }
    }
  };

  const handleCameraToggle = () => {
    setIncludeCamera((prevState) => !prevState);
  };

  const handleDownloadVideo = () => {
    if (recordedChunks.length > 0) {
      const blob = new Blob(recordedChunks, {
        type: 'video/webm',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'lecture-recording.webm';
      a.click();
      URL.revokeObjectURL(url);
      setRecordedChunks([]);
      setVideoReady(false);
    }
  };

  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [cameraStream]);

  return (
    <div style={styles.container}>
      <div style={styles.leftSection}>
        <h2 style={styles.title}>{lectureTitle}</h2>
        <div style={styles.controlPanel}>
          <label>
            <input
              type="checkbox"
              checked={includeCamera}
              onChange={handleCameraToggle}
            />
            Include Camera
          </label>
          {includeCamera && (
            <div style={styles.cameraPreview}>
              <h3>Camera Preview</h3>
              <video ref={videoRef} autoPlay style={styles.cameraVideo}></video>
            </div>
          )}
          <div style={styles.buttons}>
            {!isRecording ? (
              <button onClick={handleStartRecording}>Start Recording</button>
            ) : (
              <button onClick={handleStopRecording}>Stop Recording</button>
            )}
          </div>
          {isRecording && <p style={styles.recordingCue}>Recording in Progress...</p>}
          {videoReady && (
            <button onClick={handleDownloadVideo}>Get Recorded Video</button>
          )}
        </div>
      </div>
      <div style={styles.rightSection}>
        <h2 style={styles.documentTitle}>{file ? file.name : 'Document Viewer'}</h2>
        {/* PDF viewer component or other document rendering logic */}
        {pdfUrl && <iframe src={pdfUrl} style={styles.pdfViewer} />}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    height: '100vh',
  },
  leftSection: {
    flex: '0 0 300px',
    padding: '20px',
    borderRight: '2px solid #ccc',
    boxSizing: 'border-box',
    overflowY: 'auto',
  },
  controlPanel: {
    marginBottom: '20px',
  },
  cameraPreview: {
    marginTop: '20px',
  },
  cameraVideo: {
    width: '100%',
    height: 'auto',
    border: '1px solid black',
  },
  buttons: {
    marginTop: '20px',
  },
  recordingCue: {
    color: 'red',
    marginTop: '10px',
  },
  rightSection: {
    flex: '1',
    padding: '20px',
    overflowY: 'auto',
  },
  documentTitle: {
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  pdfViewer: {
    width: '100%',
    height: 'calc(100vh - 40px)', // Adjust as needed
    border: 'none',
  },
  title: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '20px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
};

export default LectureRecorder;
