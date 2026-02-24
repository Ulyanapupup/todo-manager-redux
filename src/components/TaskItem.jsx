import React from 'react';

function TaskItem({ task, toggleDone, deleteTask }) {
  return (
    // Зачеркивает выполненное
    // Кликабельный тескт
    <li className="task-item" 
    style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
      <span onClick={() => toggleDone(task.id)}>
        {task.done ? '✓' : '⭕'} {task.text} [{task.category}]
      </span>
      <button onClick={() => deleteTask(task.id)}>Удалить</button>
    </li>
  );
}

export default TaskItem;