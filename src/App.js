






import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink
} from 'react-router-dom';
import './App.css';
import DataView from './components/DataView';
import SchemaView from './components/SchemaView';
import AddTableModal from './components/AddTableModal';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const addTable = (table) => {
    setTables([...tables, table]);
    closeModal();
  };

  return (
    <Router>
      <div className="App">
        <aside className={`sidebar ${isSidebarOpen ? '' : 'collapsed'}`}>
          <button
            className="toggle-button"
            onClick={toggleSidebar}
          >
            {isSidebarOpen ? '<' : '>'}
          </button>
          <div className="sidebar-content">
            <div className="logo-container">
              <span className="logo">🗄️</span>
              <h2>DataViewer</h2>
            </div>
            <ul>
              {tables.map((table, index) => (
                <li
                  key={index}
                  onClick={() => setSelectedTable(table)}
                  className={selectedTable?.name === table.name ? 'active' : ''}
                >
                  {table.name}
                </li>
              ))}
            </ul>
            <button className="add-button" onClick={openModal}>
              +
            </button>
          </div>
        </aside>

        <main className={`main-content ${isSidebarOpen ? '' : 'expanded'}`}>
          <nav className="navbar">
            <NavLink to="/data">Data</NavLink>
            <NavLink to="/schema">Schema</NavLink>
          </nav>

          <Routes>
            <Route path="/data" element={<DataView table={selectedTable} />} />
            <Route path="/schema" element={<SchemaView table={selectedTable} />} />
            <Route path="/" element={<DataView table={selectedTable} />} />
          </Routes>

          {isModalOpen && (
            <AddTableModal
              onClose={closeModal}
              onAdd={addTable}
            />
          )}
        </main>
      </div>
    </Router>
  );
}

export default App;





