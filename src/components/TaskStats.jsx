import React from 'react';

function TaskStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;
  const active = total - completed;

  return (
    <div>
      <p>Всего: {total}</p>
      <p>Активные: {active}</p>
      <p>Выполненные: {completed}</p>
    </div>
  );
}

export default TaskStats;