type AISetupPanelProps = {
  assistantImage: string | null;
  setAssistantImage: (image: string | null) => void;
};

export const AISetupPanel: React.FC<AISetupPanelProps> = ({ assistantImage, setAssistantImage }) => {
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAssistantImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-gray-800 p-4 rounded text-sm text-gray-300">
        <h3 className="font-bold text-white mb-2">How to Use:</h3>
        <ol className="list-decimal list-inside space-y-1">
          <li>Select your assistant's desired attitude.</li>
          <li>Enter your TTS API key if you're using text-to-speech.</li>
          <li>Select your AI Provider and enter the required API Key.</li>
          <li>Upload a custom image to serve as your assistant's avatar.</li>
        </ol>
      </div>

      <label className="block">AI Mode:
        <select className="bg-gray-200 text-black p-2 rounded w-full">
            <option>Cloud AI</option>
            <option>Gemma (Offline - Browser WebGPU)</option>
        </select>
      </label>
      <label className="block">Attitude: 
        <select className="bg-gray-200 text-black p-2 rounded w-full">
            <option>Happy</option><option>Playful</option><option>Arrogant</option><option>Professional</option>
        </select>
      </label>
      <label className="block">TTS API Key: <input type="password" className="bg-gray-200 text-black p-2 rounded w-full" /></label>
      <label className="block">AI Provider:
        <select className="bg-gray-200 text-black p-2 rounded w-full">
            <option>Google Gemini</option>
            <option>OpenAI</option>
            <option>Ollama</option>
            <option>LiteRT</option>
        </select>
      </label>
      <label className="block">API Key: <input type="password" className="bg-gray-200 text-black p-2 rounded w-full" /></label>
      <label className="block">Assistant Image: <input type="file" onChange={handleImageUpload} className="w-full" /></label>
    </div>
  );
};
