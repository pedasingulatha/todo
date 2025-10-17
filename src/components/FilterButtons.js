import React from 'react';

const FilterButtons = ({ filter, setFilter, darkMode }) => {
  const buttons = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className="filter-buttons">
      {buttons.map(btn => (
        <button
          key={btn.value}
          className={`filter-btn${filter === btn.value ? ' active' : ''}`}
          data-filter={btn.value}
          onClick={() => setFilter(btn.value)}
          style={{
            backgroundColor: filter === btn.value
              ? (darkMode ? '#005a92' : '#2980b9')
              : undefined,
            color: filter === btn.value ? '#fff' : undefined
          }}
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;
