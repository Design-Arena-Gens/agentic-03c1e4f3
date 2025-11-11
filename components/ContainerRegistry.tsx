'use client'

import { useState } from 'react'
import { Plus, Package, Download, Trash2, Tag, Shield, Clock } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Badge from './ui/Badge'
import Modal from './ui/Modal'

export default function ContainerRegistry() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const images = [
    {
      id: '1',
      name: 'api-gateway',
      registry: 'registry.company.com',
      tags: ['latest', 'v2.3.1', 'v2.3.0'],
      size: '145 MB',
      pushed: '2h ago',
      pulls: 1243,
      vulnerabilities: { critical: 0, high: 0, medium: 2, low: 5 }
    },
    {
      id: '2',
      name: 'auth-service',
      registry: 'registry.company.com',
      tags: ['latest', 'v1.8.4'],
      size: '98 MB',
      pushed: '1d ago',
      pulls: 856,
      vulnerabilities: { critical: 0, high: 1, medium: 3, low: 8 }
    },
    {
      id: '3',
      name: 'payment-service',
      registry: 'registry.company.com',
      tags: ['latest', 'v3.1.0', 'v3.0.9'],
      size: '167 MB',
      pushed: '5h ago',
      pulls: 432,
      vulnerabilities: { critical: 0, high: 0, medium: 1, low: 4 }
    },
    {
      id: '4',
      name: 'notification-worker',
      registry: 'registry.company.com',
      tags: ['latest', 'v1.2.3'],
      size: '112 MB',
      pushed: '3d ago',
      pulls: 278,
      vulnerabilities: { critical: 0, high: 0, medium: 0, low: 2 }
    }
  ]

  const registryStats = {
    totalImages: 24,
    totalSize: '3.2 GB',
    totalPulls: 12456,
    vulnerableImages: 3
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Container Registry</h1>
          <p className="text-gray-600 mt-1">Manage container images and artifacts</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus size={20} className="mr-2" aria-hidden="true" />
          Push Image
        </Button>
      </div>

      {/* Registry Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Images</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{registryStats.totalImages}</p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Package className="text-primary-600" size={24} aria-hidden="true" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Size</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{registryStats.totalSize}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Download className="text-blue-600" size={24} aria-hidden="true" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Pulls</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{registryStats.totalPulls.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Download className="text-green-600" size={24} aria-hidden="true" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Vulnerable</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{registryStats.vulnerableImages}</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <Shield className="text-orange-600" size={24} aria-hidden="true" />
            </div>
          </div>
        </Card>
      </div>

      {/* Images List */}
      <div className="grid grid-cols-1 gap-6">
        {images.map((image) => (
          <Card key={image.id}>
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary-50 rounded-lg">
                    <Package className="text-primary-600" size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{image.name}</h3>
                    <p className="text-sm text-gray-600">{image.registry}/{image.name}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {image.vulnerabilities.critical > 0 && (
                    <Badge variant="error">
                      {image.vulnerabilities.critical} Critical
                    </Badge>
                  )}
                  {image.vulnerabilities.high > 0 && (
                    <Badge variant="warning">
                      {image.vulnerabilities.high} High
                    </Badge>
                  )}
                  {image.vulnerabilities.critical === 0 && image.vulnerabilities.high === 0 && (
                    <Badge variant="success">Secure</Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <Tag size={16} className="mr-2" aria-hidden="true" />
                  <span>{image.tags.length} tags</span>
                </div>
                <div className="flex items-center">
                  <Package size={16} className="mr-2" aria-hidden="true" />
                  <span>{image.size}</span>
                </div>
                <div className="flex items-center">
                  <Clock size={16} className="mr-2" aria-hidden="true" />
                  <span>Pushed {image.pushed}</span>
                </div>
                <div className="flex items-center">
                  <Download size={16} className="mr-2" aria-hidden="true" />
                  <span>{image.pulls.toLocaleString()} pulls</span>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Available Tags:</p>
                <div className="flex flex-wrap gap-2">
                  {image.tags.map((tag) => (
                    <code key={tag} className="px-3 py-1 bg-gray-100 text-gray-800 rounded text-sm">
                      {tag}
                    </code>
                  ))}
                </div>
              </div>

              {(image.vulnerabilities.critical > 0 || image.vulnerabilities.high > 0 || image.vulnerabilities.medium > 0) && (
                <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <div className="flex items-start">
                    <Shield className="text-orange-600 mt-0.5 mr-2 flex-shrink-0" size={18} aria-hidden="true" />
                    <div className="text-sm">
                      <p className="font-medium text-orange-900">Security Vulnerabilities Detected</p>
                      <p className="text-orange-700 mt-1">
                        {image.vulnerabilities.critical > 0 && `${image.vulnerabilities.critical} critical, `}
                        {image.vulnerabilities.high > 0 && `${image.vulnerabilities.high} high, `}
                        {image.vulnerabilities.medium > 0 && `${image.vulnerabilities.medium} medium, `}
                        {image.vulnerabilities.low} low severity issues found
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end space-x-2 pt-4 border-t border-gray-200">
                <Button variant="secondary" size="sm" title="View details">
                  <Package size={16} className="mr-1" aria-hidden="true" />
                  Details
                </Button>
                <Button variant="secondary" size="sm" title="Pull image">
                  <Download size={16} className="mr-1" aria-hidden="true" />
                  Pull
                </Button>
                <Button variant="secondary" size="sm" title="Scan for vulnerabilities">
                  <Shield size={16} className="mr-1" aria-hidden="true" />
                  Scan
                </Button>
                <Button variant="danger" size="sm" title="Delete image">
                  <Trash2 size={16} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Push Image Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Push Image" size="lg">
        <form className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-blue-900">
              <strong>Registry URL:</strong> registry.company.com
            </p>
          </div>

          <div>
            <label htmlFor="image-name" className="block text-sm font-medium text-gray-700 mb-1">
              Image Name
            </label>
            <input
              id="image-name"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., my-service"
            />
          </div>

          <div>
            <label htmlFor="image-tag" className="block text-sm font-medium text-gray-700 mb-1">
              Tag
            </label>
            <input
              id="image-tag"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., v1.0.0 or latest"
            />
          </div>

          <div>
            <label htmlFor="dockerfile-path" className="block text-sm font-medium text-gray-700 mb-1">
              Dockerfile Path
            </label>
            <input
              id="dockerfile-path"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., ./Dockerfile"
            />
          </div>

          <div>
            <label htmlFor="build-context" className="block text-sm font-medium text-gray-700 mb-1">
              Build Context
            </label>
            <input
              id="build-context"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., . (current directory)"
            />
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <input id="scan-vulnerabilities" type="checkbox" defaultChecked className="mr-2" />
              <label htmlFor="scan-vulnerabilities" className="text-sm text-gray-700">
                Scan for vulnerabilities
              </label>
            </div>
            <div className="flex items-center">
              <input id="auto-deploy" type="checkbox" className="mr-2" />
              <label htmlFor="auto-deploy" className="text-sm text-gray-700">
                Auto-deploy after push
              </label>
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-sm font-medium text-gray-900 mb-2">Push Command:</p>
            <code className="text-xs text-gray-700 block">
              docker build -t registry.company.com/[image-name]:[tag] .
              <br />
              docker push registry.company.com/[image-name]:[tag]
            </code>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsAddModalOpen(false)}>
              Push Image
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
