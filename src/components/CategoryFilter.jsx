import React from 'react';

function CategoryFilter({ categories, selected, onSelect }) {
  return (
    // Проходит по всем категориям и создает кнопки
    <div className="category-filter">
      <button onClick={() => onSelect('')}>Все</button>
      {categories.map((cat) => (
        <button
          key={cat}
          className={`category-btn ${selected === cat ? 'active' : ''}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;