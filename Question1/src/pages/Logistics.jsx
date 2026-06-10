import { useMemo } from 'react'
import { Truck, PackageCheck, Clock, AlertTriangle } from 'lucide-react'
import { useDashboard } from '../context/DashboardContext.jsx'
import logisticsData from '../data/logisticsData.js'

const statusConfig = {
  Delivered: { badge: 'badge-success', icon: PackageCheck },
  'In Transit': { badge: 'badge-info', icon: Truck },
  Delayed: { badge: 'badge-danger', icon: AlertTriangle },
}

export default function Logistics() {
  const { logisticFilters, setLogisticFilters } = useDashboard()

  const filteredData = useMemo(() => {
    if (logisticFilters.status) {
      return logisticsData.filter(
        (shipment) => shipment.status.toLowerCase() === logisticFilters.status.toLowerCase()
      )
    }
    return logisticsData
  }, [logisticFilters])

  const summary = useMemo(() => {
    return {
      delivered: logisticsData.filter((s) => s.status === 'Delivered').length,
      inTransit: logisticsData.filter((s) => s.status === 'In Transit').length,
      delayed: logisticsData.filter((s) => s.status === 'Delayed').length,
    }
  }, [])

  const handleStatusFilter = (status) => {
    if (logisticFilters.status === status) {
      setLogisticFilters({})
    } else {
      setLogisticFilters({ status })
    }
  }

  const summaryCards = [
    {
      key: 'delivered',
      label: 'Delivered',
      count: summary.delivered,
      icon: PackageCheck,
      color: 'text-success',
      bg: 'bg-success-light',
      status: 'delivered',
    },
    {
      key: 'inTransit',
      label: 'In Transit',
      count: summary.inTransit,
      icon: Truck,
      color: 'text-primary',
      bg: 'bg-primary-light',
      status: 'in transit',
    },
    {
      key: 'delayed',
      label: 'Delayed',
      count: summary.delayed,
      icon: AlertTriangle,
      color: 'text-danger',
      bg: 'bg-danger-light',
      status: 'delayed',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary">Logistics Management</h2>
        <p className="text-sm text-text-muted mt-1">
          Track and manage shipments across all carriers
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {summaryCards.map(({ key, label, count, icon: Icon, color, bg, status }) => {
          const isActive = logisticFilters.status === status
          return (
            <button
              key={key}
              onClick={() => handleStatusFilter(status)}
              className={`card flex items-center justify-between text-left transition-all duration-150 ${
                isActive
                  ? 'ring-2 ring-primary border-primary'
                  : 'hover:shadow-card-hover'
              }`}
            >
              <div>
                <p className="text-sm text-text-muted font-medium">{label}</p>
                <p className="text-3xl font-semibold text-text-primary mt-1">{count}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-6 h-6 ${color}`} />
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Filter Banner */}
      {logisticFilters.status && (
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-primary-light/30 border border-primary/10">
          <Clock className="w-4 h-4 text-primary" />
          <p className="text-sm text-text-secondary">
            Showing shipments with status:{' '}
            <span className="font-semibold text-primary capitalize">{logisticFilters.status}</span>
          </p>
          <button
            onClick={() => setLogisticFilters({})}
            className="ml-auto text-xs text-primary hover:text-primary-hover font-medium"
          >
            Clear filter
          </button>
        </div>
      )}

      {/* Shipment Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                  Tracking ID
                </th>
                <th className="text-left py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                  Carrier
                </th>
                <th className="text-left py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                  Destination
                </th>
                <th className="text-left py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                  Status
                </th>
                <th className="text-right py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                  ETA
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((shipment) => {
                const config = statusConfig[shipment.status] || statusConfig['In Transit']
                const StatusIcon = config.icon
                return (
                  <tr
                    key={shipment.id}
                    className="border-b border-border last:border-0 hover:bg-background transition-colors"
                  >
                    <td className="py-3 px-4">
                      <span className="font-mono text-xs font-medium text-text-primary">
                        {shipment.id}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-text-primary">{shipment.carrier}</span>
                    </td>
                    <td className="py-3 px-4 text-text-secondary">{shipment.destination}</td>
                    <td className="py-3 px-4">
                      <span className={`${config.badge} inline-flex items-center gap-1`}>
                        <StatusIcon className="w-3 h-3" />
                        {shipment.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-text-secondary font-mono text-xs">
                      {shipment.eta}
                    </td>
                  </tr>
                )
              })}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-text-muted">
                    <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-text-muted" />
                    No shipments match the selected filter
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
