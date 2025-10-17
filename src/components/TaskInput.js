import React, { useState } from 'react';

const TaskInput = ({ addTask }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('low');

  const handleAdd = () => {
    if (text.trim() === '') {
      alert('Please enter a task.');
      return;
    }
    addTask(text.trim(), priority);
    setText('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="top-controls">
      <input
        type="text"
        id="taskInput"
        placeholder="Add a new task..."
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyPress}
        autoFocus
      />
      <select
        id="prioritySelect"
        title="Select Priority"
        value={priority}
        onChange={e => setPriority(e.target.value)}
      >
        <option value="low" defaultValue>Low Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="high">High Priority</option>
      </select>
      <button id="addBtn" title="Add Task" onClick={handleAdd}>Add</button>
    </div>
  );
};

export default TaskInput;
