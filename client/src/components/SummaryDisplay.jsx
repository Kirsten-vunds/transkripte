import React from 'react';

const SummaryDisplay = ({ summary }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    alert('Zusammenfassung in Zwischenablage kopiert!');
  };

  return (
    <div className="section">
      <div className="section-header">
        <h2>🧠 Zusammenfassung</h2>
      </div>

      <div className="summary-box">
        <div className="summary-content">
          {summary.split('\n').map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>

      <div className="actions">
        <button onClick={handleCopy} className="btn btn-secondary">
          📋 Kopieren
        </button>
      </div>
    </div>
  );
};

export default SummaryDisplay;
