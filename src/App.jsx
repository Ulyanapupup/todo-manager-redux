import React, { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import CategoryFilter from './components/CategoryFilter';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]); // Создает массив задач
  const [filterCategory, setFilterCategory] = useState(''); // Выбирает категорию

  const addTask = ({ text, category }) => {
    const newTask = {
      id: Date.now(),
      text,
      done: false, // Статус задачи
      date: new Date().toLocaleDateString(), // Дата создания
      category,
    };
    setTasks([...tasks, newTask]); // Добавляет новую задачу к существующим
  };

  // Переключает статус
  const toggleDone = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  // Удаляет задачу
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Удаляет выполненную задачу
  const deleteCompleted = () => {
    setTasks(tasks.filter((t) => !t.done));
  };

  // Категории для фильтрации
  // Создает массив из коллекции уникальных категорий
  const categories = [...new Set(tasks.map((t) => t.category).filter(Boolean))];

  // Рендер
  return (
    <div>
      <h1>Менеджер задач</h1>
      <TaskForm addTask={addTask} />
      <CategoryFilter
        categories={categories}
        selected={filterCategory}
        onSelect={setFilterCategory}
      />
      <TaskList
        tasks={tasks}
        toggleDone={toggleDone}
        deleteTask={deleteTask}
        filterCategory={filterCategory}
      />
      <TaskStats tasks={tasks} />
      <button className="clear-btn" onClick={deleteCompleted}>Удалить выполненные</button>
    </div>
  );
}

export default App;