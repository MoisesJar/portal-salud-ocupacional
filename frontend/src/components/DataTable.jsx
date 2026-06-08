const DataTable = ({ data, columns }) => {
  return (
    <table>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col}>{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {/* Renderizar filas aquí */}
      </tbody>
    </table>
  );
};

export default DataTable;
