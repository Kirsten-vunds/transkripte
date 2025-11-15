import React, { useState } from 'react';
import VideoUploader from './components/VideoUploader';
import TranscriptDisplay from './components/TranscriptDisplay';
import SummaryDisplay from './components/SummaryDisplay';
import ExportButtons from './components/ExportButtons';
import './App.css';

function App() {
  const [uploadedVideo, setUploadedVideo] = useState(null);
  const [transcript, setTranscript] = useState('');
  const [summary, setSummary] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState('');

  const handleVideoUploaded = (videoData) => {
    setUploadedVideo(videoData);
    setTranscript('');
    setSummary('');
  };

  const handleTranscriptComplete = (transcriptData) => {
    setTranscript(transcriptData.transcript);
  };

  const handleSummaryComplete = (summaryData) => {
    setSummary(summaryData);
  };

  const handleReset = () => {
    setUploadedVideo(null);
    setTranscript('');
    setSummary('');
    setIsProcessing(false);
    setCurrentStep('');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎥 Video2Summary</h1>
        <p className="subtitle">KI-gestützte Video-Transkription & Zusammenfassung</p>
      </header>

      <main className="app-main">
        {!uploadedVideo ? (
          <VideoUploader
            onVideoUploaded={handleVideoUploaded}
            setIsProcessing={setIsProcessing}
            setCurrentStep={setCurrentStep}
          />
        ) : (
          <div className="results-container">
            <div className="video-info">
              <h3>📄 {uploadedVideo.filename}</h3>
              <p className="file-size">
                {(uploadedVideo.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <button onClick={handleReset} className="btn btn-secondary">
                Neues Video hochladen
              </button>
            </div>

            {isProcessing && (
              <div className="processing-status">
                <div className="spinner"></div>
                <p>{currentStep}</p>
              </div>
            )}

            {transcript && (
              <>
                <TranscriptDisplay
                  transcript={transcript}
                  videoPath={uploadedVideo.path}
                  onSummaryComplete={handleSummaryComplete}
                  setIsProcessing={setIsProcessing}
                  setCurrentStep={setCurrentStep}
                />

                {summary && (
                  <>
                    <SummaryDisplay summary={summary} />
                    <ExportButtons
                      transcript={transcript}
                      summary={summary}
                      filename={uploadedVideo.filename.replace(/\.[^/.]+$/, '')}
                    />
                  </>
                )}
              </>
            )}

            {!transcript && !isProcessing && (
              <TranscriptDisplay
                transcript=""
                videoPath={uploadedVideo.path}
                onTranscriptComplete={handleTranscriptComplete}
                setIsProcessing={setIsProcessing}
                setCurrentStep={setCurrentStep}
              />
            )}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by OpenAI Whisper & GPT-4</p>
      </footer>
    </div>
  );
}

export default App;
