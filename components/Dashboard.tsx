'use client'

import { Server, Activity, HardDrive, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import Card from './ui/Card'
import Badge from './ui/Badge'

export default function Dashboard() {
  const cpuData = [
    { time: '00:00', usage: 45 },
    { time: '04:00', usage: 38 },
    { time: '08:00', usage: 62 },
    { time: '12:00', usage: 75 },
    { time: '16:00', usage: 68 },
    { time: '20:00', usage: 52 },
    { time: '23:59', usage: 48 },
  ]

  const memoryData = [
    { time: '00:00', usage: 4.2 },
    { time: '04:00', usage: 3.8 },
    { time: '08:00', usage: 5.6 },
    { time: '12:00', usage: 6.8 },
    { time: '16:00', usage: 6.2 },
    { time: '20:00', usage: 5.1 },
    { time: '23:59', usage: 4.5 },
  ]

  const clusterDistribution = [
    { name: 'Production', value: 45, color: '#3f51b5' },
    { name: 'Staging', value: 30, color: '#7986cb' },
    { name: 'Development', value: 25, color: '#c5cae9' },
  ]

  const clusters = [
    { name: 'prod-us-east-1', status: 'healthy', nodes: 12, version: '1.28.3', uptime: '45d 12h' },
    { name: 'prod-eu-west-1', status: 'healthy', nodes: 10, version: '1.28.3', uptime: '45d 12h' },
    { name: 'staging-us-east-1', status: 'warning', nodes: 6, version: '1.28.2', uptime: '12d 6h' },
    { name: 'dev-us-east-1', status: 'healthy', nodes: 4, version: '1.29.0', uptime: '3d 18h' },
  ]

  const applications = [
    { name: 'api-gateway', namespace: 'production', replicas: '3/3', status: 'running', health: 98 },
    { name: 'auth-service', namespace: 'production', replicas: '2/2', status: 'running', health: 100 },
    { name: 'payment-service', namespace: 'production', replicas: '2/3', status: 'degraded', health: 67 },
    { name: 'notification-worker', namespace: 'production', replicas: '5/5', status: 'running', health: 95 },
    { name: 'analytics-pipeline', namespace: 'production', replicas: '3/3', status: 'running', health: 99 },
  ]

  const alerts = [
    { severity: 'warning', message: 'High memory usage on staging cluster', time: '5m ago' },
    { severity: 'info', message: 'Cluster upgrade available: v1.29.1', time: '2h ago' },
    { severity: 'error', message: 'Payment service replica unavailable', time: '15m ago' },
  ]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-1">Monitor your Kubernetes infrastructure at a glance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Clusters</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">4</p>
              <p className="text-sm text-green-600 mt-1">↑ 1 from last month</p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Server className="text-primary-600" size={24} aria-hidden="true" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Nodes</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">32</p>
              <p className="text-sm text-green-600 mt-1">↑ 4 nodes added</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <HardDrive className="text-blue-600" size={24} aria-hidden="true" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Pods</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">248</p>
              <p className="text-sm text-gray-600 mt-1">Across all clusters</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Activity className="text-green-600" size={24} aria-hidden="true" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Alerts</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">3</p>
              <p className="text-sm text-orange-600 mt-1">1 requires attention</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <AlertCircle className="text-orange-600" size={24} aria-hidden="true" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="CPU Usage (24h)">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={cpuData}>
              <defs>
                <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3f51b5" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3f51b5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="time" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #ddd', borderRadius: '4px' }}
                formatter={(value) => [`${value}%`, 'CPU Usage']}
              />
              <Area type="monotone" dataKey="usage" stroke="#3f51b5" fillOpacity={1} fill="url(#colorCpu)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Memory Usage (24h)">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={memoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="time" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #ddd', borderRadius: '4px' }}
                formatter={(value) => [`${value} GB`, 'Memory']}
              />
              <Line type="monotone" dataKey="usage" stroke="#3f51b5" strokeWidth={2} dot={{ fill: '#3f51b5' }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Cluster Distribution and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Cluster Distribution">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={clusterDistribution}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {clusterDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, 'Usage']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {clusterDistribution.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span className="font-medium text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Recent Alerts" className="lg:col-span-2">
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div key={index} className="flex items-start p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <AlertCircle
                  size={20}
                  className={`flex-shrink-0 mt-0.5 ${
                    alert.severity === 'error' ? 'text-red-600' :
                    alert.severity === 'warning' ? 'text-orange-600' :
                    'text-blue-600'
                  }`}
                  aria-label={`${alert.severity} alert`}
                />
                <div className="ml-3 flex-1">
                  <p className="text-sm text-gray-900">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-1 flex items-center">
                    <Clock size={12} className="mr-1" aria-hidden="true" />
                    {alert.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Clusters Status */}
      <Card title="Cluster Health">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Cluster Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Nodes</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Version</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Uptime</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {clusters.map((cluster) => (
                <tr key={cluster.name} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{cluster.name}</td>
                  <td className="px-4 py-3">
                    <Badge variant={cluster.status === 'healthy' ? 'success' : 'warning'}>
                      {cluster.status === 'healthy' ? (
                        <CheckCircle size={14} className="mr-1" aria-hidden="true" />
                      ) : (
                        <AlertCircle size={14} className="mr-1" aria-hidden="true" />
                      )}
                      {cluster.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{cluster.nodes}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{cluster.version}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{cluster.uptime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Applications Status */}
      <Card title="Deployed Applications">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Application</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Namespace</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Replicas</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {applications.map((app) => (
                <tr key={app.name} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{app.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{app.namespace}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{app.replicas}</td>
                  <td className="px-4 py-3">
                    <Badge variant={app.status === 'running' ? 'success' : 'warning'}>
                      {app.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center">
                      <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className={`h-2 rounded-full ${
                            app.health >= 95 ? 'bg-green-600' :
                            app.health >= 70 ? 'bg-orange-600' :
                            'bg-red-600'
                          }`}
                          style={{ width: `${app.health}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-700">{app.health}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
