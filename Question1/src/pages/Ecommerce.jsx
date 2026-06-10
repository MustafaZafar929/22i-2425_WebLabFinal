import { useMemo } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from 'recharts'
import { useDashboard } from '../context/DashboardContext.jsx'

const TIME_RANGE_LABELS = {
  '12months': 'Last 12 Months',
  '30days': 'Last 30 Days',
  '7days': 'Last 7 Days',
  '24hours': 'Last 24 Hours',
}

const DEVICE_DATA = [
  { name: 'Desktop', value: 58, color: '#2563EB' },
  { name: 'Mobile', value: 29, color: '#93C5FD' },
  { name: 'Tablet', value: 13, color: '#DBEAFE' },
]

export default function Ecommerce() {
  const { timeRange, productList } = useDashboard()

  const timeLabel = TIME_RANGE_LABELS[timeRange] || 'Last 12 Months'

  // Category calculations from productList
  const categoryStats = useMemo(() => {
    if (!productList || productList.length === 0) return []

    const grouped = {}
    productList.forEach((product) => {
      const cat = product.category || 'Uncategorized'
      if (!grouped[cat]) {
        grouped[cat] = { category: cat, totalStock: 0, totalValue: 0 }
      }
      grouped[cat].totalStock += product.stock || 0
      grouped[cat].totalValue += (product.price || 0) * (product.stock || 0)
    })

    return Object.values(grouped).sort((a, b) => b.totalValue - a.totalValue)
  }, [productList])

  const topInventory = useMemo(() => {
    return [...categoryStats]
      .sort((a, b) => b.totalStock - a.totalStock)
      .slice(0, 8)
  }, [categoryStats])

  const topValue = useMemo(() => {
    return [...categoryStats]
      .sort((a, b) => b.totalValue - a.totalValue)
      .slice(0, 8)
  }, [categoryStats])

  return (
    <div className="space-y-6">
      {/* Time Range Banner */}
      <div className="card bg-primary-light/30 border-primary/10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <p className="text-sm text-text-secondary">
            Displaying insights optimized for the{' '}
            <span className="font-semibold text-primary">{timeLabel}</span>
          </p>
        </div>
      </div>

      {/* Device Segmentation + Category Value side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Device Doughnut Chart */}
        <div className="card">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Device Segmentation</h3>
          <div className="h-72 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DEVICE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {DEVICE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.04)',
                    fontSize: '13px',
                  }}
                  formatter={(value) => [`${value}%`, 'Share']}
                />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => (
                    <span className="text-sm text-text-secondary">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Value Bar Chart */}
        <div className="card">
          <h3 className="text-sm font-semibold text-text-primary mb-4">
            Highest Value Categories
          </h3>
          {topValue.length === 0 ? (
            <div className="h-72 flex items-center justify-center text-text-muted text-sm">
              No product data available
            </div>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topValue}
                  layout="vertical"
                  margin={{ left: 10, right: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <YAxis
                    type="category"
                    dataKey="category"
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    axisLine={false}
                    tickLine={false}
                    width={100}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid #E2E8F0',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.04)',
                      fontSize: '13px',
                    }}
                    formatter={(value) => [`$${value.toLocaleString()}`, 'Total Value']}
                  />
                  <Bar dataKey="totalValue" fill="#2563EB" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Highest Inventory */}
      <div className="card">
        <h3 className="text-sm font-semibold text-text-primary mb-4">
          Highest Inventory by Category
        </h3>
        {topInventory.length === 0 ? (
          <div className="py-12 text-center text-text-muted text-sm">
            No product data available
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                    Category
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                    Total Stock
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                    Total Value
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-text-muted text-xs uppercase tracking-wider">
                    Avg Price
                  </th>
                </tr>
              </thead>
              <tbody>
                {topInventory.map((stat) => {
                  const productCount = productList.filter(
                    (p) => (p.category || 'Uncategorized') === stat.category
                  ).length
                  return (
                    <tr
                      key={stat.category}
                      className="border-b border-border last:border-0 hover:bg-background transition-colors"
                    >
                      <td className="py-3 px-4">
                        <span className="font-medium text-text-primary">{stat.category}</span>
                        <span className="text-text-muted ml-2">({productCount} products)</span>
                      </td>
                      <td className="py-3 px-4 text-right font-medium text-text-primary">
                        {stat.totalStock.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-right text-text-secondary">
                        ${stat.totalValue.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-right text-text-secondary">
                        ${productCount > 0 ? (stat.totalValue / stat.totalStock).toFixed(2) : '0.00'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
