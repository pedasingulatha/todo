import React from 'react';

const TaskList = ({ tasks, toggleComplete, removeTask, updateTask }) => {
  const handleEdit = (index, currentText) => {
    const newText = prompt('Edit task:', currentText);
    if (newText !== null && newText.trim() !== '') {
      updateTask(index, newText.trim());
    } else if (newText !== null) {
      alert('Task cannot be empty.');
    }
  };

  return (
    <ul id="taskList" draggable="true">
      {tasks.map((task, index) => (
        <li
          key={index}
          className={`${task.priority} ${task.completed ? 'completed' : ''}`}
          onClick={() => toggleComplete(index)}
          draggable={true}
          onDoubleClick={(e) => {
            e.stopPropagation();
            if (!task.completed) handleEdit(index, task.text);
          }}
          style={{ borderLeftColor: getPriorityColor(task.priority) }}
        >
          {task.text}
          <button
            className="removeBtn"
            title="Remove Task"
            onClick={e => {
              e.stopPropagation();
              removeTask(index);
            }}
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
};

const getPriorityColor = (priority) => {
  switch (priority) {
    case 'low':
      return 'var(--color-low)';
    case 'medium':
      return 'var(--color-medium)';
    case 'high':
      return 'var(--color-high)';
    default:
      return 'transparent';
  }
};

export default TaskList;
