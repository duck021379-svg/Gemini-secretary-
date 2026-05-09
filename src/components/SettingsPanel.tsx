export const SettingsPanel = ({ edgePanelColor, setEdgePanelColor }: { edgePanelColor: string; setEdgePanelColor: (color: string) => void }) => (
    <div className="space-y-4">
      <p>Configure your assistant settings here.</p>
      <label className="block">Theme: <select className="bg-gray-200 text-black p-2 rounded w-full"><option>Dark</option><option>Light</option></select></label>
      <label className="block">Language: <select className="bg-gray-200 text-black p-2 rounded w-full"><option>English</option><option>Spanish</option></select></label>
      
      <label className="block">TTS Service:
        <select className="bg-gray-200 text-black p-2 rounded w-full">
            <option>Default</option>
            <option>LiteRT</option>
            <option>MediaPipe</option>
        </select>
      </label>

      <label className="block">Volume: <input type="range" className="w-full" /></label>
      <label className="block flex items-center gap-2"><input type="checkbox" /> Save Created Images</label>
      <label className="block">Accent Color: <input type="color" className="w-full h-10" /></label>
      <label className="block">Edge Panel Color: 
        <select value={edgePanelColor} onChange={(e) => setEdgePanelColor(e.target.value)} className="bg-gray-200 text-black p-2 rounded w-full">
            <option value="purple">Purple</option>
            <option value="blue">Blue</option>
            <option value="red">Red</option>
            <option value="green">Green</option>
        </select>
      </label>
    </div>
  );
