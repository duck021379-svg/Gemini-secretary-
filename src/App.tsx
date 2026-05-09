/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { EdgePanel } from './components/EdgePanel';
import { SettingsPanel } from './components/SettingsPanel';
import { PluginsPanel } from './components/PluginsPanel';
import { TaskPanel } from './components/TaskPanel';
import { AppDrawerPanel } from './components/AppDrawerPanel';
import { AISetupPanel } from './components/AISetupPanel';
import { auth, googleProvider, signInWithPopup } from './lib/firebase';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';

export default function App() {
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [selectedPanel, setSelectedPanel] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [edgePanelColor, setEdgePanelColor] = useState('purple');
  const [assistantImage, setAssistantImage] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
  }, []);

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error(error);
    }
  };

  const panels = [
    { id: 'settings', title: 'Settings', position: 'left' as const, component: <SettingsPanel edgePanelColor={edgePanelColor} setEdgePanelColor={setEdgePanelColor} />, style: 'top-[20%]' },
    { id: 'plugins', title: 'Plugins', position: 'left' as const, component: <PluginsPanel />, style: 'top-[60%]' },
    { id: 'ai', title: 'AI Setup', position: 'right' as const, component: <AISetupPanel assistantImage={assistantImage} setAssistantImage={setAssistantImage} />, style: 'top-[20%]' },
    { id: 'tasks', title: 'Tasks', position: 'right' as const, component: <TaskPanel />, style: 'top-[40%]' },
    { id: 'apps', title: 'App Drawer', position: 'right' as const, component: <AppDrawerPanel />, style: 'top-[60%]' },
  ];

  const handlePanelTap = (id: string) => {
    if (openPanel === id) {
      setOpenPanel(null);
    } else if (selectedPanel === id) {
      setOpenPanel(id);
      setSelectedPanel(null);
    } else {
      setSelectedPanel(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white relative border-[6px] border-[#009A44] rounded-3xl m-2 flex flex-col items-center justify-center p-8">
      <div className="absolute top-4 right-4">
          {user ? (
            <button onClick={() => signOut(auth)} className="bg-red-600 p-2 rounded">Sign Out</button>
          ) : (
            <button onClick={handleSignIn} className="bg-blue-600 p-2 rounded">Sign In with Google</button>
          )}
      </div>
      <h1 className="text-4xl font-bold text-purple-500">Bella, your assistant</h1>
      
      <div className="w-64 h-96 bg-gray-800 border-4 border-purple-600 rounded-3xl my-8 flex items-center justify-center text-gray-500 shadow-inner overflow-hidden relative group">
        {assistantImage ? (
          <img src={assistantImage} alt="Assistant" className="w-full h-full object-cover" />
        ) : (
          'AI Visual Window'
        )}
        <input 
          type="file" 
          accept="image/*" 
          ref={fileInputRef} 
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onloadend = () => {
                setAssistantImage(reader.result as string);
              };
              reader.readAsDataURL(file);
            }
          }}
          className="hidden"
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="absolute bottom-4 right-4 bg-purple-600 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Add/Update Avatar"
        >
          📷
        </button>
      </div>

      {panels.map((panel) => (
        <button
          key={panel.id}
          onClick={() => handlePanelTap(panel.id)}
          className={`fixed ${panel.position}-0 ${panel.style} w-6 h-40 bg-purple-700 rounded-l-2xl ${selectedPanel === panel.id ? 'ring-2 ring-yellow-400' : ''} transition-all flex items-center justify-center`}
          style={{
            writingMode: 'vertical-rl',
          }}
        >
          {panel.title}
        </button>
      ))}

      {panels.map((panel) => (
        <EdgePanel
          key={panel.id}
          isOpen={openPanel === panel.id}
          onClose={() => setOpenPanel(null)}
          title={panel.title}
          position={panel.position}
          edgePanelColor={edgePanelColor}
        >
          {panel.component}
        </EdgePanel>
      ))}

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gray-800 flex items-center gap-4">
        <button onClick={() => setIsMuted(!isMuted)} className="p-2 bg-gray-700 rounded">
          {isMuted ? '🔇' : '🔊'}
        </button>
        <input 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)}
          className="flex-grow bg-gray-700 p-2 rounded"
          placeholder="Text or voice input..."
        />
        <button className="p-2 bg-blue-600 rounded">🎤</button>
      </div>
    </div>
  );
}
