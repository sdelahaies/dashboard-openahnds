




import React, { useState } from 'react';

const AddTableModal = ({ onClose, onAdd }) => {
  const [type, setType] = useState('sql');
  const [name, setName] = useState('');
  const [connectionString, setConnectionString] = useState('');
  const [path, setPath] = useState('');
  const [delimiter, setDelimiter] = useState(',');

  const handleSubmit = (e) => {
    e.preventDefault();

    let tableDetails;

    if (type === 'sql') {
      tableDetails = {
        type: 'sql',
        name,
        connectionString
      };
    } else if (type === 'csv') {
      // For CSV, we need to parse the file and extract headers
      tableDetails = {
        type: 'csv',
        name,
        path,
        delimiter
      };
    }

    onAdd(tableDetails);
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Add Table</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>
              Type:
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="sql">SQL Database</option>
                <option value="csv">CSV File</option>
              </select>
            </label>
          </div>

          {type === 'sql' && (
            <>
              <div>
                <label>
                  Name:
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </label>
              </div>
              <div>
                <label>
                  Connection String:
                  <input
                    type="text"
                    value={connectionString}
                    onChange={(e) => setConnectionString(e.target.value)}
                    required
                  />
                </label>
              </div>
            </>
          )}

          {type === 'csv' && (
            <>
              <div>
                <label>
                  Name:
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </label>
              </div>
              <div>
                <label>
                  File Path:
                  <input
                    type="text"
                    value={path}
                    onChange={(e) => setPath(e.target.value)}
                    required
                  />
                </label>
              </div>
              <div>
                <label>
                  Delimiter:
                  <input
                    type="text"
                    value={delimiter}
                    onChange={(e) => setDelimiter(e.target.value)}
                    maxLength={1}
                    required
                  />
                </label>
              </div>
            </>
          )}

          <button type="submit">Add</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </form>
      </div>
    </div>
  );
};

export default AddTableModal;




