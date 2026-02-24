import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, toggleDone, deleteTask, filterCategory }) {
  const filteredTasks = filterCategory
    ? tasks.filter((t) => t.category === filterCategory)
    : tasks;

  return (
    <ul>
      {filteredTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleDone={toggleDone}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;