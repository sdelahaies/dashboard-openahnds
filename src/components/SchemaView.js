





import React from 'react';

const SchemaView = ({ table }) => {
  if (!table) {
    return <div>Select a table to view its schema</div>;
  }

  let schemaData;

  if (table.type === 'sql') {
    // For SQL tables, we would need to implement a backend API
    // that connects to the database and fetches schema information
    schemaData = [
      { column: 'id', type: 'integer' },
      { column: 'name', type: 'varchar(255)' },
      { column: 'created_at', type: 'timestamp' }
    ];
  } else if (table.type === 'csv') {
    // For CSV files, we can use the first row as headers
    schemaData = table.path ? [
      { column: 'name', type: 'string' },
      { column: 'age', type: 'integer' },
      { column: 'city', type: 'string' }
    ] : [];
  }

  return (
    <div className="schema-view">
      <h2>{table.name} Schema</h2>
      <table>
        <thead>
          <tr>
            <th>Column Name</th>
            <th>Data Type</th>
          </tr>
        </thead>
        <tbody>
          {schemaData.map((column, index) => (
            <tr key={index}>
              <td>{column.column}</td>
              <td>{column.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SchemaView;





