import { Routes, Route } from 'react-router-dom';
import ListaPage from './pages/ListaPage';
import FormularioPage from './pages/FormularioPage';
import EditarPage from './pages/EditarPage';
import LoginPage from './pages/LoginPage';
import PublicaPage from './pages/PublicaPage';
import Navbar from './Componentes/Navbar';
import PrivateRoute from './routes/PrivateRoute';
import { useAuth } from './context/AuthContext';

function App() {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto p-6 overflow-hidden">
      {user && <Navbar />}
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/publica" element={<PublicaPage />} />

        <Route path="/lista" element={
          <PrivateRoute><ListaPage /></PrivateRoute>
        } />

        <Route path="/nuevo" element={
          <PrivateRoute rol="ADMIN"><FormularioPage /></PrivateRoute>
        } />

        <Route path="/editar/:id" element={
          <PrivateRoute rol="ADMIN"><EditarPage /></PrivateRoute>
        } />

        <Route path="/menu_inicio" element={
          <PrivateRoute><ListaPage /></PrivateRoute>
        } />
      </Routes>
    </div>
  );
}

export default App;