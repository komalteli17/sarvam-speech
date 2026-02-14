
export const transcribeAudio = async (audioBlob, apiKey, mode = 'transcribe') => {
  const formData = new FormData();
  formData.append('file', audioBlob, 'audio.wav'); // Filename is important
  formData.append('model', 'saaras:v3'); // Updated to latest valid model
  if (mode === 'translate') {
    formData.append('prompt', 'translate to english'); // Sometimes prompt helps, but 'mode' isn't explicitly mentioned as a standard parameter in all docs, 
    // however, the search result says "mode" parameter is key for saaras:v3.
    // Let's trust the search result [1] which says "mode: translate".
    // But wait, standard OpenAI Whisper API uses "prompt" or calling a "translations" endpoint. 
    // Sarvam might follow similar patterns or have its own. 
    // The search result said: "The primary parameter for enabling translation is mode... used in conjunction with the saaras:v3 model".
    // So I will append 'mode'.
    formData.append('mode', 'translate');
  } else {
    // Default or explicit transcribe
    // formData.append('mode', 'transcribe'); // Optional if default
  }

  try {
    const response = await fetch('https://api.sarvam.ai/speech-to-text', {
      method: 'POST',
      headers: {
        'api-subscription-key': apiKey,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    return data.transcript;
  } catch (error) {
    console.error("Sarvam API Error:", error);
    throw error;
  }
};
