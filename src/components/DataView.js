

import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DataView = ({ table }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    if (table) {
      fetchTableData(table);
    }
  }, [table]);

  const fetchTableData = async (table) => {
    try {
      let response;

      if (table.type === 'sql') {
        // For SQL tables, we would need to implement a backend API
        // that connects to the database and fetches data
        console.log('Fetching SQL table:', table);
        // Example: response = await axios.get(`/api/sql?table=${table.name}`);
      } else if (table.type === 'csv') {
        // For CSV files, we can directly fetch the file
        console.log('Fetching CSV file:', table.path);
        response = await axios.get(table.path);

        const text = await response.text();
        const rows = text.split('\n').map(row => row.split(table.delimiter));
        setData(rows);
      }

    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  if (!table) {
    return <div>Select a table to view its data</div>;
  }

  return (
    <div className="data-view">
      <h2>{table.name} Data</h2>
      <table>
        <thead>
          <tr>
            {data[0] && data[0].map((col, index) => (
              <th key={index}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.slice(1).map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataView;

