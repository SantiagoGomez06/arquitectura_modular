import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getClientes } from '../../services/clienteService'
import { usePagination } from '../../hooks/usePagination'
import PageHeader from '../../components/PageHeader'
import Table from '../../components/Table'
import Pagination from '../../components/Pagination'
import Button from '../../components/Button'
import Input from '../../components/Input'
import Spinner from '../../components/Spinner'
import { formatDate } from '../../utils/formatDate'

const LIMIT = 10

export default function ClienteListPage() {
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [loading, setLoading] = useState(true)
  const { page, setPage, totalPages, reset } = usePagination({ total, limit: LIMIT })

  const fetchClientes = useCallback(async () => {
    setLoading(true)
    try {
      const res = await getClientes({ page, limit: LIMIT, search })
      setData(res.data)
      setTotal(res.total)
    } finally {
      setLoading(false)
    }
  }, [page, search])

  useEffect(() => {
    fetchClientes()
  }, [fetchClientes])

  const handleSearch = (e) => {
    e.preventDefault()
    reset()
    setSearch(searchInput)
  }

  const columns = [
    { key: 'nombre', label: 'Nombre' },
    { key: 'documento', label: 'Documento' },
    { key: 'telefono', label: 'Teléfono' },
    {
      key: 'createdAt',
      label: 'Registro',
      render: (row) => formatDate(row.createdAt),
    },
    {
      key: 'actions',
      label: '',
      render: (row) => (
        <Link
          to={`/clientes/${row.id}`}
          className="text-accent-400 hover:text-accent-300 text-sm font-medium"
        >
          Ver detalle →
        </Link>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Clientes"
        subtitle="Gestiona la base de clientes del taller"
        actions={
          <Link to="/clientes/nuevo">
            <Button>+ Nuevo cliente</Button>
          </Link>
        }
      />

      <form onSubmit={handleSearch} className="mb-4 flex flex-wrap gap-2">
        <Input
          placeholder="Buscar por nombre o documento..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="flex-1 min-w-[200px]"
        />
        <Button type="submit" variant="secondary">
          Buscar
        </Button>
      </form>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      ) : (
        <>
          <Table columns={columns} data={data} emptyMessage="No hay clientes activos" />
          <Pagination
            page={page}
            totalPages={totalPages}
            total={total}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  )
}
