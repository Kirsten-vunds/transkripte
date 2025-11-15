import React from 'react';
import axios from 'axios';

const ExportButtons = ({ transcript, summary, filename }) => {
  const handleExport = async (format) => {
    try {
      const response = await axios.post('/api/video/export', {
        transcript,
        summary,
        format,
        filename
      }, {
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${filename}.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Export error:', err);
      alert('Export fehlgeschlagen: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="section">
      <h2>📄 Export</h2>
      <div className="export-buttons">
        <button
          onClick={() => handleExport('txt')}
          className="btn btn-export"
        >
          📝 Als TXT herunterladen
        </button>
        <button
          onClick={() => handleExport('md')}
          className="btn btn-export"
        >
          📑 Als Markdown herunterladen
        </button>
        <button
          onClick={() => handleExport('docx')}
          className="btn btn-export"
        >
          📄 Als DOCX herunterladen
        </button>
      </div>
    </div>
  );
};

export default ExportButtons;
