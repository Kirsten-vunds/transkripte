import React, { useState, useRef } from 'react';
import axios from 'axios';

const VideoUploader = ({ onVideoUploaded, setIsProcessing, setCurrentStep }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileSelect = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = async (file) => {
    setError('');
    setUploadProgress(0);
    setIsProcessing(true);
    setCurrentStep('Video wird hochgeladen...');

    const formData = new FormData();
    formData.append('video', file);

    try {
      const response = await axios.post('/api/video/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: (progressEvent) => {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(progress);
        }
      });

      if (response.data.success) {
        onVideoUploaded(response.data);
        setIsProcessing(false);
        setCurrentStep('');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Upload fehlgeschlagen');
      setIsProcessing(false);
      setCurrentStep('');
      console.error('Upload error:', err);
    }
  };

  return (
    <div className="uploader-container">
      <div
        className={`drop-zone ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="drop-zone-content">
          <div className="upload-icon">📤</div>
          <h2>Video hochladen</h2>
          <p>Ziehen Sie eine Video-Datei hierher oder klicken Sie zum Auswählen</p>
          <p className="supported-formats">
            Unterstützte Formate: MP4, MOV, AVI, MKV, WEBM
          </p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
      </div>

      {uploadProgress > 0 && uploadProgress < 100 && (
        <div className="progress-container">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
          <p className="progress-text">{uploadProgress}% hochgeladen</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}
    </div>
  );
};

export default VideoUploader;
