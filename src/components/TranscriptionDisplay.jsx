import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const TranscriptionDisplay = ({ text }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!text) return null;

    return (
        <div className="transcription-container">
            <div className="transcription-header">
                <h2 className="label" style={{ fontSize: '1.25rem', margin: 0 }}>Transcription</h2>
                <button
                    onClick={handleCopy}
                    className="btn btn-outline btn-sm"
                    title="Copy to clipboard"
                >
                    {copied ? <Check size={16} color="var(--color-success)" /> : <Copy size={16} />}
                    {copied ? "Copied" : "Copy"}
                </button>
            </div>

            <div className="transcription-box">
                {text}
            </div>
        </div>
    );
};

export default TranscriptionDisplay;
