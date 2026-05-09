import { useState } from 'react';

export const TaskPanel = () => {
  const [tasks, setTasks] = useState<{ id: number; text: string; completed: boolean; priority: 'low' | 'medium' | 'high' }[]>([]);
  const [newTask, setNewTask] = useState('');
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const priorityOrder = { high: 0, medium: 1, low: 2 };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false, priority: newPriority }].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]));
      setNewTask('');
    }
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-xl font-bold">Tasks</h2>
      <div className="flex gap-2">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="bg-gray-200 text-black p-2 rounded w-full"
        />
        <select
          value={newPriority}
          onChange={(e) => setNewPriority(e.target.value as 'low' | 'medium' | 'high')}
          className="bg-gray-200 text-black p-2 rounded"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button onClick={addTask} className="bg-green-600 text-white p-2 rounded">Add</button>
      </div>
      <ul className="space-y-2">
        {tasks.map(task => (
          <li key={task.id} className="flex justify-between items-center bg-gray-100 p-2 rounded text-black">
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => toggleTask(task.id)}
            >
              <span className={`font-semibold text-xs px-2 py-1 rounded ${
                task.priority === 'high' ? 'bg-red-200 text-red-800' :
                task.priority === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                'bg-blue-200 text-blue-800'
              }`}>
                {task.priority.toUpperCase()}
              </span>
              <span className={task.completed ? 'line-through text-gray-500' : ''}>
                {task.text}
              </span>
            </div>
            <button onClick={() => removeTask(task.id)} className="bg-red-500 text-white px-2 py-1 rounded text-sm">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
