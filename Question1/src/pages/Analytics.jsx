import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts'
import { Users, Eye, Clock, Activity } from 'lucide-react'
import { useDashboard } from '../context/DashboardContext.jsx'
import { getProducts } from '../services/api.js'

const TIME_RANGE_OPTIONS = [
  { value: '12months', label: '12 Months' },
  { value: '30days', label: '30 Days' },
  { value: '7days', label: '7 Days' },
  { value: '24hours', label: '24 Hours' },
]

function generateChartData(timeRange) {
  const config = {
    '12months': { points: 12, format: (i) => `2026-${String(i + 1).padStart(2, '0')}` },
    '30days': { points: 30, format: (i) => `Day ${i + 1}` },
    '7days': { points: 7, format: (i) => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i] },
    '24hours': { points: 24, format: (i) => `${String(i).padStart(2, '0')}:00` },
  }

  const { points, format } = config[timeRange] || config['12months']

  return Array.from({ length: points }, (_, i) => ({
    name: format(i),
    visitors: Math.floor(Math.random() * 5000) + 2000,
    pageviews: Math.floor(Math.random() * 15000) + 5000,
    activeUsers: Math.floor(Math.random() * 3000) + 800,
  }))
}

function generateKPIs(timeRange) {
  const multiplier = {
    '12months': 12,
    '30days': 1,
    '7days': 0.25,
    '24hours': 0.035,
  }[timeRange] || 1

  return {
    visitors: Math.floor((Math.random() * 20000 + 50000) * multiplier),
    pageviews: Math.floor((Math.random() * 80000 + 200000) * multiplier),
    bounceRate: (Math.random() * 20 + 25).toFixed(1),
    duration: `${Math.floor(Math.random() * 3) + 3}m ${Math.floor(Math.random() * 60)}s`,
  }
}

const kpiCards = [
  { key: 'visitors', label: 'Unique Visitors', icon: Users, color: 'text-primary', bg: 'bg-primary-light' },
  { key: 'pageviews', label: 'Total Pageviews', icon: Eye, color: 'text-success', bg: 'bg-success-light' },
  { key: 'bounceRate', label: 'Bounce Rate', icon: Activity, color: 'text-warning', bg: 'bg-warning-light', suffix: '%' },
  { key: 'duration', label: 'Visit Duration', icon: Clock, color: 'text-[#7C3AED]', bg: 'bg-[#EDE9FE]' },
]

export default function Analytics() {
  const { timeRange, setTimeRange, productList, setProductList, setSelectedProductId } = useDashboard()
  const navigate = useNavigate()

  const chartData = useMemo(() => generateChartData(timeRange), [timeRange])
  const kpis = useMemo(() => generateKPIs(timeRange), [timeRange])

  useEffect(() => {
    if (productList.length === 0) {
      getProducts(7)
        .then((products) => setProductList(products))
        .catch(() => {})
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const recentOrders = productList.slice(0, 7)

  const handleProductClick = (product) => {
    setSelectedProductId(product.id)
    navigate('/products')
  }

  return (
    <div className="space-y-6">
      {/* Time Range Toggle */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text-primary">Overview</h2>
        <div className="flex bg-background border border-border rounded-lg p-1 gap-0.5">
          {TIME_RANGE_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => setTimeRange(option.value)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-150 ${
                timeRange === option.value
                  ? 'bg-surface text-text-primary shadow-card'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map(({ key, label, icon: Icon, color, bg, suffix }) => (
          <div key={key} className="card flex items-start justify-between">
            <div>
              <p className="text-sm text-text-muted font-medium">{label}</p>
              <p className="text-2xl font-semibold text-text-primary mt-1">
                {kpis[key]}{suffix || ''}
              </p>
            </div>
            <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Page Views & Visitors */}
        <div className="card">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Traffic Overview</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  axisLine={{ stroke: '#E2E8F0' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.04)',
                    fontSize: '13px',
                  }}
                />
                <Bar dataKey="visitors" fill="#2563EB" radius={[4, 4, 0, 0]} name="Visitors" />
                <Bar dataKey="pageviews" fill="#93C5FD" radius={[4, 4, 0, 0]} name="Pageviews" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart - Active Users */}
        <div className="card">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Active Users</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  axisLine={{ stroke: '#E2E8F0' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.04)',
                    fontSize: '13px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="activeUsers"
                  stroke="#16A34A"
                  strokeWidth={2}
                  dot={{ fill: '#16A34A', r: 3, strokeWidth: 0 }}
                  activeDot={{ r: 5, strokeWidth: 0 }}
                  name="Active Users"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="card">
        <h3 className="text-sm font-semibold text-text-primary mb-4">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                  Product
                </th>
                <th className="text-left py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                  Category
                </th>
                <th className="text-right py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                  Price
                </th>
                <th className="text-right py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                  Stock
                </th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((product) => (
                <tr key={product.id} className="border-b border-border last:border-0 hover:bg-background transition-colors">
                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleProductClick(product)}
                      className="text-primary hover:text-primary-hover font-medium text-left transition-colors"
                    >
                      {product.title}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-text-secondary">{product.category}</td>
                  <td className="py-3 px-4 text-right text-text-primary font-medium">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className={`badge ${product.stock > 50 ? 'badge-success' : product.stock > 20 ? 'badge-warning' : 'badge-danger'}`}>
                      {product.stock}
                    </span>
                  </td>
                </tr>
              ))}
              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-text-muted">
                    Loading products...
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
