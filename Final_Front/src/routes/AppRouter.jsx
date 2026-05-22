import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '../context/AuthContext'
import AuthLayout from '../layouts/AuthLayout'
import AppLayout from '../layouts/AppLayout'
import PrivateRoute from './PrivateRoute'
import RoleRoute from './RoleRoute'
import LoginPage from '../modules/auth/LoginPage'
import ClienteListPage from '../modules/clientes/ClienteListPage'
import ClienteFormPage from '../modules/clientes/ClienteFormPage'
import ClienteDetailPage from '../modules/clientes/ClienteDetailPage'
import BicicletaFormPage from '../modules/bicicletas/BicicletaFormPage'
import ServiciosPage from '../modules/servicios/ServiciosPage'
import DashboardPage from '../modules/dashboard/DashboardPage'
import { ROLES } from '../utils/constants'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a222d',
              color: '#f3f4f6',
              border: '1px solid #2f3d4f',
            },
          }}
        />
        <Routes>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          <Route
            element={
              <PrivateRoute>
                <AppLayout />
              </PrivateRoute>
            }
          >
            <Route path="/" element={<Navigate to="/clientes" replace />} />
            <Route path="/clientes" element={<ClienteListPage />} />
            <Route path="/clientes/nuevo" element={<ClienteFormPage />} />
            <Route path="/clientes/:id" element={<ClienteDetailPage />} />
            <Route path="/clientes/:id/editar" element={<ClienteFormPage />} />
            <Route
              path="/clientes/:clienteId/bicicletas/nueva"
              element={<BicicletaFormPage />}
            />
            <Route
              path="/clientes/:clienteId/bicicletas/:id/editar"
              element={<BicicletaFormPage />}
            />
            <Route path="/bicicletas/:bicicletaId/servicios" element={<ServiciosPage />} />
            <Route
              path="/dashboard"
              element={
                <RoleRoute allowedRoles={[ROLES.ADMIN]}>
                  <DashboardPage />
                </RoleRoute>
              }
            />
          </Route>

          <Route path="*" element={<Navigate to="/clientes" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
