# Sarvam Speech

A modern, clean web application to record audio and transcribe/translate it using Sarvam AI's powerful Speech-to-Text API.

## Features

- **Premium UI**: Glassmorphism design, smooth animations, and a clean interface.
- **Audio Visualizer**: Real-time feedback while recording.
- **Secure**: API keys are stored only in your browser's memory.
- **Sarvam AI Integration**: Uses the `saaras:v1` model for high accuracy.

## How to Run

### Prerequisites
- Node.js installed.
- A legitimate [Sarvam AI API Key](https://sarvam.ai).

### Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Start the Server**:
    **Windows (PowerShell)**:
    If you see an error about scripts being disabled, use this command:
    ```powershell
    cmd /c "npm run dev"
    ```
    
    **Mac/Linux/Command Prompt**:
    ```bash
    npm run dev
    ```

3.  **Open the App**:
    Visit `http://localhost:5173` in your browser.
