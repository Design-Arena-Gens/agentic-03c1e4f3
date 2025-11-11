'use client'

import { useState } from 'react'
import { Activity, AlertTriangle, Search, Download, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import Card from './ui/Card'
import Button from './ui/Button'
import Badge from './ui/Badge'

export default function MonitoringLogs() {
  const [selectedService, setSelectedService] = useState('all')
  const [logLevel, setLogLevel] = useState('all')

  const metricsData = [
    { time: '00:00', requests: 1200, errors: 5, latency: 120 },
    { time: '04:00', requests: 800, errors: 2, latency: 95 },
    { time: '08:00', requests: 2400, errors: 12, latency: 180 },
    { time: '12:00', requests: 3500, errors: 18, latency: 240 },
    { time: '16:00', requests: 3200, errors: 15, latency: 210 },
    { time: '20:00', requests: 2100, errors: 8, latency: 160 },
    { time: '23:59', requests: 1500, errors: 6, latency: 140 },
  ]

  const logs = [
    {
      timestamp: '2025-11-10 14:23:45',
      level: 'error',
      service: 'payment-service',
      message: 'Database connection timeout',
      pod: 'payment-service-7d9f8c-abc12'
    },
    {
      timestamp: '2025-11-10 14:23:42',
      level: 'warning',
      service: 'auth-service',
      message: 'High memory usage detected: 85%',
      pod: 'auth-service-5c8e7b-def34'
    },
    {
      timestamp: '2025-11-10 14:23:38',
      level: 'info',
      service: 'api-gateway',
      message: 'Request completed successfully',
      pod: 'api-gateway-9f2d1a-ghi56'
    },
    {
      timestamp: '2025-11-10 14:23:35',
      level: 'error',
      service: 'payment-service',
      message: 'Failed to process transaction: timeout',
      pod: 'payment-service-7d9f8c-abc12'
    },
    {
      timestamp: '2025-11-10 14:23:30',
      level: 'info',
      service: 'notification-worker',
      message: 'Email sent successfully',
      pod: 'notification-worker-3a5b6c-jkl78'
    },
    {
      timestamp: '2025-11-10 14:23:28',
      level: 'warning',
      service: 'api-gateway',
      message: 'Rate limit approaching for client: 192.168.1.100',
      pod: 'api-gateway-9f2d1a-ghi56'
    }
  ]

  const activeAlerts = [
    {
      severity: 'critical',
      service: 'payment-service',
      message: 'Pod crash loop detected',
      since: '15m ago',
      count: 5
    },
    {
      severity: 'warning',
      service: 'staging-us-east-1',
      message: 'Memory usage above 80%',
      since: '5m ago',
      count: 1
    },
    {
      severity: 'warning',
      service: 'auth-service',
      message: 'Response time degradation',
      since: '2h ago',
      count: 3
    }
  ]

  const metrics = [
    { label: 'Request Rate', value: '3,245/min', change: '+12%', trend: 'up' },
    { label: 'Error Rate', value: '0.42%', change: '-8%', trend: 'down' },
    { label: 'Avg Latency', value: '185ms', change: '+5%', trend: 'up' },
    { label: 'Active Connections', value: '1,247', change: '+3%', trend: 'up' }
  ]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Monitoring & Logs</h1>
        <p className="text-gray-600 mt-1">Real-time metrics and log aggregation</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index}>
            <div>
              <p className="text-sm text-gray-600">{metric.label}</p>
              <div className="flex items-baseline justify-between mt-2">
                <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
                <div className={`flex items-center text-sm ${
                  metric.trend === 'down' ? 'text-green-600' : 'text-orange-600'
                }`}>
                  {metric.trend === 'up' ? (
                    <TrendingUp size={16} className="mr-1" aria-hidden="true" />
                  ) : (
                    <TrendingDown size={16} className="mr-1" aria-hidden="true" />
                  )}
                  {metric.change}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Request & Error Rate (24h)">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={metricsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="time" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #ddd', borderRadius: '4px' }} />
              <Legend />
              <Bar dataKey="requests" fill="#3f51b5" name="Requests" />
              <Bar dataKey="errors" fill="#f44336" name="Errors" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Average Latency (24h)">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={metricsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="time" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #ddd', borderRadius: '4px' }}
                formatter={(value) => [`${value}ms`, 'Latency']}
              />
              <Line type="monotone" dataKey="latency" stroke="#ff9800" strokeWidth={2} dot={{ fill: '#ff9800' }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Active Alerts */}
      <Card title="Active Alerts">
        <div className="space-y-3">
          {activeAlerts.map((alert, index) => (
            <div key={index} className={`flex items-start p-4 rounded-lg border-l-4 ${
              alert.severity === 'critical' ? 'bg-red-50 border-red-600' :
              'bg-orange-50 border-orange-600'
            }`}>
              <AlertTriangle
                size={20}
                className={`flex-shrink-0 mt-0.5 ${
                  alert.severity === 'critical' ? 'text-red-600' : 'text-orange-600'
                }`}
                aria-label={`${alert.severity} alert`}
              />
              <div className="ml-3 flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-900">{alert.service}</p>
                  <Badge variant={alert.severity === 'critical' ? 'error' : 'warning'}>
                    {alert.severity}
                  </Badge>
                </div>
                <p className="text-sm text-gray-700 mt-1">{alert.message}</p>
                <p className="text-xs text-gray-600 mt-2">
                  Triggered {alert.since} • Count: {alert.count}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Logs Viewer */}
      <Card title="Application Logs">
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <label htmlFor="service-filter" className="sr-only">Filter by service</label>
              <select
                id="service-filter"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Services</option>
                <option value="api-gateway">API Gateway</option>
                <option value="auth-service">Auth Service</option>
                <option value="payment-service">Payment Service</option>
                <option value="notification-worker">Notification Worker</option>
              </select>
            </div>

            <div className="flex-1 min-w-[200px]">
              <label htmlFor="log-level-filter" className="sr-only">Filter by log level</label>
              <select
                id="log-level-filter"
                value={logLevel}
                onChange={(e) => setLogLevel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Levels</option>
                <option value="error">Error</option>
                <option value="warning">Warning</option>
                <option value="info">Info</option>
              </select>
            </div>

            <div className="flex-1 min-w-[200px]">
              <label htmlFor="search-logs" className="sr-only">Search logs</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} aria-hidden="true" />
                <input
                  id="search-logs"
                  type="text"
                  placeholder="Search logs..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="secondary" size="md" title="Refresh logs">
                <RefreshCw size={18} aria-hidden="true" />
              </Button>
              <Button variant="secondary" size="md" title="Download logs">
                <Download size={18} aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Logs Table */}
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <div className="max-h-96 overflow-y-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Timestamp</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Level</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Service</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Message</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Pod</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {logs.map((log, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-xs font-mono text-gray-700 whitespace-nowrap">{log.timestamp}</td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={
                            log.level === 'error' ? 'error' :
                            log.level === 'warning' ? 'warning' :
                            'info'
                          }
                        >
                          {log.level}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 font-medium">{log.service}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{log.message}</td>
                      <td className="px-4 py-3 text-xs font-mono text-gray-600">{log.pod}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
