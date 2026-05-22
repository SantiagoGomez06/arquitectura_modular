import { useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  getDashboardResumen,
  downloadReportePdf,
} from '../../services/dashboardService'
import { formatCurrency } from '../../utils/formatCurrency'
import PageHeader from '../../components/PageHeader'
import Button from '../../components/Button'
import Spinner from '../../components/Spinner'
import toast from 'react-hot-toast'

const MESES = [
  { value: 1, label: 'Enero' },
  { value: 2, label: 'Febrero' },
  { value: 3, label: 'Marzo' },
  { value: 4, label: 'Abril' },
  { value: 5, label: 'Mayo' },
  { value: 6, label: 'Junio' },
  { value: 7, label: 'Julio' },
  { value: 8, label: 'Agosto' },
  { value: 9, label: 'Septiembre' },
  { value: 10, label: 'Octubre' },
  { value: 11, label: 'Noviembre' },
  { value: 12, label: 'Diciembre' },
]

const chartTooltipStyle = {
  contentStyle: {
    background: '#1a222d',
    border: '1px solid #2f3d4f',
    borderRadius: '8px',
  },
  labelStyle: { color: '#9ca3af' },
}

export default function DashboardPage() {
  const now = new Date()
  const [mes, setMes] = useState(now.getMonth() + 1)
  const [anio, setAnio] = useState(now.getFullYear())
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    setLoading(true)
    getDashboardResumen(mes, anio)
      .then(setData)
      .finally(() => setLoading(false))
  }, [mes, anio])

  const handleExportPdf = async () => {
    setExporting(true)
    try {
      const blob = await downloadReportePdf(mes, anio)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `reporte-tallerpro-${mes}-${anio}.pdf`
      a.click()
      URL.revokeObjectURL(url)
      toast.success('Reporte descargado')
    } catch {
      toast.error('No se pudo exportar el reporte')
    } finally {
      setExporting(false)
    }
  }

  if (loading || !data) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Métricas administrativas del taller"
        actions={
          <Button onClick={handleExportPdf} disabled={exporting}>
            {exporting ? 'Exportando...' : 'Exportar PDF'}
          </Button>
        }
      />

      <div className="mb-6 flex flex-wrap gap-3">
        <select
          value={mes}
          onChange={(e) => setMes(Number(e.target.value))}
          className="rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm"
        >
          {MESES.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
        <select
          value={anio}
          onChange={(e) => setAnio(Number(e.target.value))}
          className="rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm"
        >
          {[2024, 2025, 2026].map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Servicios del mes"
          value={data.serviciosMesActual}
        />
        <StatCard
          label="Ingresos del mes"
          value={formatCurrency(data.ingresosMesActual)}
        />
        <StatCard
          label="Utilidad mensual"
          value={formatCurrency(data.utilidadMensual)}
        />
        <StatCard
          label="Servicio más frecuente"
          value={data.tipoServicioMasFrecuente}
          small
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Servicios por mes">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data.serviciosPorMes}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2f3d4f" />
              <XAxis dataKey="mes" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip {...chartTooltipStyle} />
              <Bar dataKey="servicios" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Ingresos mensuales">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data.ingresosMensuales}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2f3d4f" />
              <XAxis dataKey="mes" stroke="#6b7280" fontSize={12} />
              <YAxis
                stroke="#6b7280"
                fontSize={12}
                tickFormatter={(v) => `${(v / 1e6).toFixed(1)}M`}
              />
              <Tooltip
                {...chartTooltipStyle}
                formatter={(v) => formatCurrency(v)}
              />
              <Line
                type="monotone"
                dataKey="ingresos"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={{ fill: '#f59e0b' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  )
}

function StatCard({ label, value, small }) {
  return (
    <div className="rounded-xl border border-surface-600 bg-surface-800 p-5">
      <p className="text-sm text-gray-500">{label}</p>
      <p
        className={`mt-1 font-display font-bold text-accent-400 ${
          small ? 'text-lg' : 'text-2xl'
        }`}
      >
        {value}
      </p>
    </div>
  )
}

function ChartCard({ title, children }) {
  return (
    <div className="rounded-xl border border-surface-600 bg-surface-800 p-5">
      <h3 className="mb-4 font-display text-lg font-semibold text-gray-200">{title}</h3>
      {children}
    </div>
  )
}
