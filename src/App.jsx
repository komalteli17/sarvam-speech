import React, { useState } from 'react';
import { Globe, Settings, AlertCircle } from 'lucide-react';
import Recorder from './components/Recorder';
import TranscriptionDisplay from './components/TranscriptionDisplay';
import { transcribeAudio } from './services/sarvam';
import './index.css';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [transcription, setTranscription] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);

  const [mode, setMode] = useState('transcribe');

  const handleRecordingComplete = async (audioBlob) => {
    if (!apiKey) {
      setError("Please enter your Sarvam AI API Key first.");
      return;
    }

    setIsProcessing(true);
    setError(null);
    setTranscription('');

    try {
      // Pass the selected mode to the service
      const text = await transcribeAudio(audioBlob, apiKey, mode);
      setTranscription(text);
    } catch (err) {
      setError(err.message || "Failed to process audio.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container">
      <div className="card">

        {/* Header */}
        <div className="header">
          <div className="header-icon">
            <Globe size={40} color="white" />
          </div>
          <h1 className="title">Sarvam Speech</h1>
          <p className="subtitle">Record. Transcribe. Translate.</p>
        </div>

        <div className="content">

          {/* API Key Input */}
          <div className="form-group">
            <label className="label">
              <Settings size={18} />
              API Key Configuration
            </label>
            <input
              type="password"
              placeholder="Enter your Sarvam AI API Key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="input"
            />
            <p className="helper-text">
              Your key is stored only in local browser memory and never sent to our servers.
            </p>
          </div>

          {/* Error Display */}
          {error && (
            <div className="error-box">
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}

          {/* Mode Selection */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <button
              onClick={() => setMode('transcribe')}
              className={`btn ${mode === 'transcribe' ? 'btn-primary' : 'btn-outline'}`}
            >
              Transcribe
            </button>
            <button
              onClick={() => setMode('translate')}
              className={`btn ${mode === 'translate' ? 'btn-primary' : 'btn-outline'}`}
            >
              Translate to English
            </button>
          </div>

          {/* Main Action Area */}
          <Recorder
            onRecordingComplete={handleRecordingComplete}
            isProcessing={isProcessing}
          />

          {/* Results */}
          <TranscriptionDisplay text={transcription} />

        </div>

        {/* Footer */}
        <div className="footer">
          Powered by <a href="https://sarvam.ai" target="_blank" rel="noreferrer" className="link">Sarvam AI</a>
        </div>
      </div>
    </div>
  );
}

export default App;
