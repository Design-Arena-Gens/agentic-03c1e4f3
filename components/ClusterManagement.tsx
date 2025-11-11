'use client'

import { useState } from 'react'
import { Plus, Server, Play, Pause, Trash2, RefreshCw, Settings, TrendingUp } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Badge from './ui/Badge'
import Modal from './ui/Modal'

export default function ClusterManagement() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isScaleModalOpen, setIsScaleModalOpen] = useState(false)
  const [selectedCluster, setSelectedCluster] = useState<string | null>(null)

  const clusters = [
    {
      id: '1',
      name: 'prod-us-east-1',
      region: 'US East (N. Virginia)',
      status: 'running',
      nodes: 12,
      version: '1.28.3',
      cpuUsage: 65,
      memoryUsage: 72,
      uptime: '45d 12h',
      created: '2024-09-15'
    },
    {
      id: '2',
      name: 'prod-eu-west-1',
      region: 'EU West (Ireland)',
      status: 'running',
      nodes: 10,
      version: '1.28.3',
      cpuUsage: 58,
      memoryUsage: 68,
      uptime: '45d 12h',
      created: '2024-09-15'
    },
    {
      id: '3',
      name: 'staging-us-east-1',
      region: 'US East (N. Virginia)',
      status: 'running',
      nodes: 6,
      version: '1.28.2',
      cpuUsage: 42,
      memoryUsage: 55,
      uptime: '12d 6h',
      created: '2024-10-28'
    },
    {
      id: '4',
      name: 'dev-us-east-1',
      region: 'US East (N. Virginia)',
      status: 'stopped',
      nodes: 4,
      version: '1.29.0',
      cpuUsage: 0,
      memoryUsage: 0,
      uptime: '-',
      created: '2024-11-05'
    }
  ]

  const handleScale = (clusterId: string) => {
    setSelectedCluster(clusterId)
    setIsScaleModalOpen(true)
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Cluster Management</h1>
          <p className="text-gray-600 mt-1">Manage and scale your Kubernetes clusters</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus size={20} className="mr-2" aria-hidden="true" />
          Add Cluster
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {clusters.map((cluster) => (
          <Card key={cluster.id}>
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary-50 rounded-lg">
                    <Server className="text-primary-600" size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{cluster.name}</h3>
                    <p className="text-sm text-gray-600">{cluster.region}</p>
                  </div>
                </div>
                <Badge variant={cluster.status === 'running' ? 'success' : 'default'}>
                  {cluster.status}
                </Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Nodes</p>
                  <p className="text-2xl font-bold text-gray-900">{cluster.nodes}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Version</p>
                  <p className="text-2xl font-bold text-gray-900">{cluster.version}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">CPU Usage</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-bold text-gray-900">{cluster.cpuUsage}%</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Memory Usage</p>
                  <div className="flex items-baseline">
                    <p className="text-2xl font-bold text-gray-900">{cluster.memoryUsage}%</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Uptime:</span> {cluster.uptime} •
                  <span className="font-medium ml-2">Created:</span> {cluster.created}
                </div>
                <div className="flex space-x-2">
                  {cluster.status === 'running' ? (
                    <>
                      <Button variant="secondary" size="sm" title="Pause cluster">
                        <Pause size={16} className="mr-1" aria-hidden="true" />
                        Pause
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => handleScale(cluster.id)} title="Scale cluster">
                        <TrendingUp size={16} className="mr-1" aria-hidden="true" />
                        Scale
                      </Button>
                      <Button variant="secondary" size="sm" title="Upgrade cluster">
                        <RefreshCw size={16} className="mr-1" aria-hidden="true" />
                        Upgrade
                      </Button>
                    </>
                  ) : (
                    <Button variant="primary" size="sm" title="Start cluster">
                      <Play size={16} className="mr-1" aria-hidden="true" />
                      Start
                    </Button>
                  )}
                  <Button variant="secondary" size="sm" title="Settings">
                    <Settings size={16} aria-hidden="true" />
                  </Button>
                  <Button variant="danger" size="sm" title="Delete cluster">
                    <Trash2 size={16} aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Cluster Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Cluster" size="lg">
        <form className="space-y-4">
          <div>
            <label htmlFor="cluster-name" className="block text-sm font-medium text-gray-700 mb-1">
              Cluster Name
            </label>
            <input
              id="cluster-name"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., prod-us-west-2"
            />
          </div>

          <div>
            <label htmlFor="region" className="block text-sm font-medium text-gray-700 mb-1">
              Region
            </label>
            <select
              id="region"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option>US East (N. Virginia)</option>
              <option>US West (Oregon)</option>
              <option>EU West (Ireland)</option>
              <option>EU Central (Frankfurt)</option>
              <option>Asia Pacific (Singapore)</option>
            </select>
          </div>

          <div>
            <label htmlFor="version" className="block text-sm font-medium text-gray-700 mb-1">
              Kubernetes Version
            </label>
            <select
              id="version"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option>1.29.0 (Latest)</option>
              <option>1.28.3</option>
              <option>1.28.2</option>
              <option>1.27.8</option>
            </select>
          </div>

          <div>
            <label htmlFor="nodes" className="block text-sm font-medium text-gray-700 mb-1">
              Initial Node Count
            </label>
            <input
              id="nodes"
              type="number"
              min="1"
              max="100"
              defaultValue="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label htmlFor="instance-type" className="block text-sm font-medium text-gray-700 mb-1">
              Node Instance Type
            </label>
            <select
              id="instance-type"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option>t3.medium (2 vCPU, 4 GB RAM)</option>
              <option>t3.large (2 vCPU, 8 GB RAM)</option>
              <option>t3.xlarge (4 vCPU, 16 GB RAM)</option>
              <option>m5.large (2 vCPU, 8 GB RAM)</option>
              <option>m5.xlarge (4 vCPU, 16 GB RAM)</option>
            </select>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsAddModalOpen(false)}>
              Create Cluster
            </Button>
          </div>
        </form>
      </Modal>

      {/* Scale Cluster Modal */}
      <Modal isOpen={isScaleModalOpen} onClose={() => setIsScaleModalOpen(false)} title="Scale Cluster" size="md">
        <div className="space-y-4">
          <p className="text-gray-600">
            Adjust the number of nodes for cluster: <span className="font-medium text-gray-900">{selectedCluster}</span>
          </p>

          <div>
            <label htmlFor="node-count" className="block text-sm font-medium text-gray-700 mb-1">
              Number of Nodes
            </label>
            <input
              id="node-count"
              type="number"
              min="1"
              max="100"
              defaultValue="12"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <p className="text-sm text-gray-500 mt-1">Current: 12 nodes</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <p className="text-sm text-blue-900">
              <strong>Note:</strong> Scaling operations may take several minutes to complete. Running workloads will be automatically redistributed.
            </p>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsScaleModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsScaleModalOpen(false)}>
              Scale Cluster
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
