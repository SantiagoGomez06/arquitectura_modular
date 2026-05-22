import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen">
      <div className="hidden flex-1 flex-col justify-between bg-surface-800 p-10 lg:flex">
        <div>
          <span className="font-display text-3xl font-bold text-accent-500">TallerPro</span>
          <p className="mt-2 max-w-sm text-gray-400">
            Gestión administrativa para talleres de bicicletas en Colombia.
          </p>
        </div>
        <div className="space-y-4">
          <div className="h-1 w-16 rounded bg-accent-500" />
          <p className="text-sm text-gray-500">
            Historial clínico, servicios, clientes y reportes en un solo lugar.
          </p>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center p-6">
        <Outlet />
      </div>
    </div>
  )
}
