'use client'

import { useState } from 'react'
import { Plus, FileText, GitBranch, Save, Download, Upload, Edit, Trash2, CheckCircle } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Badge from './ui/Badge'
import Modal from './ui/Modal'

export default function ConfigManagement() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedConfig, setSelectedConfig] = useState<string | null>(null)

  const configurations = [
    {
      id: '1',
      name: 'api-gateway-config',
      type: 'ConfigMap',
      namespace: 'production',
      cluster: 'prod-us-east-1',
      gitSynced: true,
      lastModified: '2h ago',
      modifiedBy: 'john.doe@company.com'
    },
    {
      id: '2',
      name: 'database-secrets',
      type: 'Secret',
      namespace: 'production',
      cluster: 'prod-us-east-1',
      gitSynced: true,
      lastModified: '1d ago',
      modifiedBy: 'jane.smith@company.com'
    },
    {
      id: '3',
      name: 'nginx-ingress',
      type: 'Ingress',
      namespace: 'production',
      cluster: 'prod-us-east-1',
      gitSynced: true,
      lastModified: '3d ago',
      modifiedBy: 'john.doe@company.com'
    },
    {
      id: '4',
      name: 'payment-deployment',
      type: 'Deployment',
      namespace: 'production',
      cluster: 'prod-us-east-1',
      gitSynced: false,
      lastModified: '5h ago',
      modifiedBy: 'bob.jones@company.com'
    }
  ]

  const gitOpsStatus = {
    connected: true,
    repository: 'github.com/company/k8s-configs',
    branch: 'main',
    lastSync: '5 minutes ago',
    syncStatus: 'synced',
    pendingChanges: 0
  }

  const recentChanges = [
    { file: 'configs/production/api-gateway.yaml', action: 'updated', user: 'john.doe', time: '2h ago', commit: 'a3f5c21' },
    { file: 'secrets/production/database.yaml', action: 'created', user: 'jane.smith', time: '1d ago', commit: 'b8d2e45' },
    { file: 'ingress/nginx.yaml', action: 'updated', user: 'john.doe', time: '3d ago', commit: 'c9f1a67' },
    { file: 'deployments/payment-service.yaml', action: 'updated', user: 'bob.jones', time: '5h ago', commit: 'd4a2b89' }
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Configuration Management</h1>
          <p className="text-gray-600 mt-1">Manage Kubernetes manifests with GitOps</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <Plus size={20} className="mr-2" aria-hidden="true" />
          Create Config
        </Button>
      </div>

      {/* GitOps Status */}
      <Card title="GitOps Status">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${gitOpsStatus.connected ? 'bg-green-50' : 'bg-red-50'}`}>
                <GitBranch className={gitOpsStatus.connected ? 'text-green-600' : 'text-red-600'} size={24} aria-hidden="true" />
              </div>
              <div>
                <p className="font-medium text-gray-900">
                  {gitOpsStatus.connected ? 'Connected to Git Repository' : 'Disconnected'}
                </p>
                <p className="text-sm text-gray-600">{gitOpsStatus.repository}</p>
              </div>
            </div>
            <Badge variant={gitOpsStatus.syncStatus === 'synced' ? 'success' : 'warning'}>
              <CheckCircle size={14} className="mr-1" aria-hidden="true" />
              {gitOpsStatus.syncStatus}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            <div>
              <p className="text-sm text-gray-600">Branch</p>
              <p className="text-lg font-semibold text-gray-900">{gitOpsStatus.branch}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Last Sync</p>
              <p className="text-lg font-semibold text-gray-900">{gitOpsStatus.lastSync}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending Changes</p>
              <p className="text-lg font-semibold text-gray-900">{gitOpsStatus.pendingChanges}</p>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4 border-t border-gray-200">
            <Button variant="secondary" size="sm">
              <Download size={16} className="mr-2" aria-hidden="true" />
              Pull Changes
            </Button>
            <Button variant="primary" size="sm">
              <Upload size={16} className="mr-2" aria-hidden="true" />
              Push Changes
            </Button>
          </div>
        </div>
      </Card>

      {/* Configurations List */}
      <Card title="Configurations">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Namespace</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Cluster</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Git Sync</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Last Modified</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {configurations.map((config) => (
                <tr key={config.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{config.name}</td>
                  <td className="px-4 py-3">
                    <Badge variant="info">{config.type}</Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{config.namespace}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{config.cluster}</td>
                  <td className="px-4 py-3">
                    <Badge variant={config.gitSynced ? 'success' : 'warning'}>
                      {config.gitSynced ? 'Synced' : 'Not Synced'}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    <div>{config.lastModified}</div>
                    <div className="text-xs text-gray-500">by {config.modifiedBy}</div>
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <Button variant="ghost" size="sm" title="Edit configuration">
                      <Edit size={16} aria-hidden="true" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Download configuration">
                      <Download size={16} aria-hidden="true" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Delete configuration">
                      <Trash2 size={16} aria-hidden="true" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Recent Changes */}
      <Card title="Recent Changes">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">File</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Action</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Commit</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentChanges.map((change, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{change.file}</td>
                  <td className="px-4 py-3">
                    <Badge variant={change.action === 'created' ? 'success' : 'info'}>
                      {change.action}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{change.user}</td>
                  <td className="px-4 py-3">
                    <code className="text-sm bg-gray-100 px-2 py-1 rounded">{change.commit}</code>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{change.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Create Configuration Modal */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create Configuration" size="lg">
        <form className="space-y-4">
          <div>
            <label htmlFor="config-name" className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              id="config-name"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., my-app-config"
            />
          </div>

          <div>
            <label htmlFor="config-type" className="block text-sm font-medium text-gray-700 mb-1">
              Type
            </label>
            <select
              id="config-type"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option>ConfigMap</option>
              <option>Secret</option>
              <option>Deployment</option>
              <option>Service</option>
              <option>Ingress</option>
              <option>StatefulSet</option>
            </select>
          </div>

          <div>
            <label htmlFor="config-namespace" className="block text-sm font-medium text-gray-700 mb-1">
              Namespace
            </label>
            <input
              id="config-namespace"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., production"
            />
          </div>

          <div>
            <label htmlFor="config-cluster" className="block text-sm font-medium text-gray-700 mb-1">
              Target Cluster
            </label>
            <select
              id="config-cluster"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option>prod-us-east-1</option>
              <option>prod-eu-west-1</option>
              <option>staging-us-east-1</option>
              <option>dev-us-east-1</option>
            </select>
          </div>

          <div>
            <label htmlFor="config-manifest" className="block text-sm font-medium text-gray-700 mb-1">
              YAML Manifest
            </label>
            <textarea
              id="config-manifest"
              rows={12}
              className="w-full px-3 py-2 border border-gray-300 rounded-md font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="apiVersion: v1&#10;kind: ConfigMap&#10;metadata:&#10;  name: my-config&#10;data:&#10;  key: value"
            />
          </div>

          <div className="flex items-center">
            <input id="git-sync" type="checkbox" defaultChecked className="mr-2" />
            <label htmlFor="git-sync" className="text-sm text-gray-700">
              Sync with Git repository
            </label>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsCreateModalOpen(false)}>
              <Save size={16} className="mr-2" aria-hidden="true" />
              Create Configuration
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
