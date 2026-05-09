import { useState } from 'react';

export const PluginsPanel = () => {
  const [plugins, setPlugins] = useState([
    { id: 'termux', name: 'Termux Link', enabled: false },
    { id: 'tasker', name: 'Tasker Integration', enabled: false },
    { id: 'acode', name: 'Acode Plugin', enabled: false },
    { id: 'macrodroid', name: 'MacroDroid', enabled: false },
  ]);
  const [searchTerm, setSearchTerm] = useState('');

  const togglePlugin = (id: string) => {
    setPlugins(prev => prev.map(p => p.id === id ? {...p, enabled: !p.enabled} : p));
  };

  const filteredPlugins = plugins.filter(plugin => 
    plugin.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-xl font-bold">Plugins</h2>
      <input
        type="text"
        placeholder="Search plugins..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="bg-gray-200 text-black p-2 rounded w-full"
      />
      {filteredPlugins.map(plugin => (
        <div key={plugin.id} className="p-4 bg-gray-100 rounded flex justify-between items-center text-black">
          <span>{plugin.name}</span>
          <div className="flex gap-2">
            <button 
              onClick={() => togglePlugin(plugin.id)}
              className={`p-2 rounded ${plugin.enabled ? 'bg-red-500' : 'bg-blue-500'} text-white`}
            >
              {plugin.enabled ? 'Disable' : 'Enable'}
            </button>
            <button className="p-2 bg-gray-300 rounded">Configure</button>
          </div>
        </div>
      ))}
    </div>
  );
};
