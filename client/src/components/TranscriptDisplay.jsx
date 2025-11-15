import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TranscriptDisplay = ({
  transcript,
  videoPath,
  onTranscriptComplete,
  onSummaryComplete,
  setIsProcessing,
  setCurrentStep
}) => {
  const [summaryType, setSummaryType] = useState('medium');
  const [localTranscript, setLocalTranscript] = useState(transcript);

  useEffect(() => {
    setLocalTranscript(transcript);
  }, [transcript]);

  const handleTranscribe = async () => {
    setIsProcessing(true);
    setCurrentStep('Video wird transkribiert...');

    try {
      const response = await axios.post('/api/video/transcribe', {
        filePath: videoPath
      });

      if (response.data.success) {
        setLocalTranscript(response.data.transcript);
        if (onTranscriptComplete) {
          onTranscriptComplete(response.data);
        }
      }
    } catch (err) {
      console.error('Transcription error:', err);
      alert('Transkription fehlgeschlagen: ' + (err.response?.data?.error || err.message));
    } finally {
      setIsProcessing(false);
      setCurrentStep('');
    }
  };

  const handleSummarize = async () => {
    setIsProcessing(true);
    setCurrentStep('Zusammenfassung wird erstellt...');

    try {
      const response = await axios.post('/api/video/summarize', {
        transcript: localTranscript,
        summaryType
      });

      if (response.data.success) {
        if (onSummaryComplete) {
          onSummaryComplete(response.data.summary);
        }
      }
    } catch (err) {
      console.error('Summarization error:', err);
      alert('Zusammenfassung fehlgeschlagen: ' + (err.response?.data?.error || err.message));
    } finally {
      setIsProcessing(false);
      setCurrentStep('');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(localTranscript);
    alert('Transkript in Zwischenablage kopiert!');
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2>✍️ Transkript</h2>
        {!localTranscript && (
          <button onClick={handleTranscribe} className="btn btn-primary">
            Transkribieren
          </button>
        )}
      </div>

      {localTranscript && (
        <>
          <div className="transcript-box">
            <pre>{localTranscript}</pre>
          </div>

          <div className="actions">
            <button onClick={handleCopy} className="btn btn-secondary">
              📋 Kopieren
            </button>
          </div>

          {onSummaryComplete && (
            <div className="summary-controls">
              <h3>Zusammenfassung erstellen</h3>
              <div className="summary-type-selector">
                <label>
                  <input
                    type="radio"
                    value="short"
                    checked={summaryType === 'short'}
                    onChange={(e) => setSummaryType(e.target.value)}
                  />
                  Kurz (3-5 Sätze)
                </label>
                <label>
                  <input
                    type="radio"
                    value="medium"
                    checked={summaryType === 'medium'}
                    onChange={(e) => setSummaryType(e.target.value)}
                  />
                  Mittel (strukturiert)
                </label>
                <label>
                  <input
                    type="radio"
                    value="detailed"
                    checked={summaryType === 'detailed'}
                    onChange={(e) => setSummaryType(e.target.value)}
                  />
                  Ausführlich
                </label>
              </div>
              <button onClick={handleSummarize} className="btn btn-primary">
                🧠 Zusammenfassen
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TranscriptDisplay;
