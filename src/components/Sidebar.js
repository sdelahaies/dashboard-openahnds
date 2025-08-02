



import React from 'react';
import { FaDatabase } from 'react-icons/fa';

const Sidebar = ({ tables, selectedTable, onSelectTable, onAddTable }) => {
  return (
    <aside className="sidebar">
      <div className="logo-container">
        <FaDatabase className="logo" />
        <h2>DataViewer</h2>
      </div>
      <ul>
        {tables.map((table, index) => (
          <li
            key={index}
            onClick={() => onSelectTable(table)}
            className={selectedTable?.name === table.name ? 'active' : ''}
          >
            {table.name}
          </li>
        ))}
      </ul>
      <button className="add-button" onClick={onAddTable}>
        +
      </button>
    </aside>
  );
};

export default Sidebar;



