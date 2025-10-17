import React, { useState, useEffect, useRef } from 'react';
import TaskInput from './components/TaskInput';
import FilterButtons from './components/FilterButtons';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem('tasks')) || [];
  });
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const addTask = (text, priority) => {
    setTasks(prev => [...prev, { text, priority, completed: false }]);
  };

  const updateTask = (index, newText) => {
    setTasks(prev => {
      const newTasks = [...prev];
      newTasks[index].text = newText;
      return newTasks;
    });
  };

  const toggleComplete = (index) => {
    setTasks(prev => {
      const newTasks = [...prev];
      newTasks[index].completed = !newTasks[index].completed;
      return newTasks;
    });
  };

  const removeTask = (index) => {
    setTasks(prev => prev.filter((_, i) => i !== index));
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(task => !task.completed));
  };

  const clearAll = () => {
    if (window.confirm('Are you sure you want to clear all tasks?')) {
      setTasks([]);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  }).filter(task => task.text.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="todo-container">
      <h1>My To-Do List</h1>

      <TaskInput addTask={addTask} />

      <div className="search-filter">
        <input
          type="search"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <FilterButtons filter={filter} setFilter={setFilter} darkMode={darkMode} />
        <button id="darkModeToggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      <TaskList
        tasks={filteredTasks}
        toggleComplete={toggleComplete}
        removeTask={removeTask}
        updateTask={updateTask}
      />

      <div className="bottom-buttons">
        <button className="clear-btn" onClick={clearCompleted}>Clear Completed</button>
        <button className="clear-btn" onClick={clearAll}>Clear All</button>
      </div>
    </div>
  );
}

export default App;
