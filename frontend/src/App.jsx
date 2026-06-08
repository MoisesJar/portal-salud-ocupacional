import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import DashboardAdmin from './pages/admin/DashboardAdmin';
// Importar otros componentes...

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin/dashboard" element={<DashboardAdmin />} />
        {/* Definir más rutas aquí */}
      </Routes>
    </Router>
  );
}

export default App;
