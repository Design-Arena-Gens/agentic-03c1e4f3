'use client'

import { useState } from 'react'
import { Plus, GitBranch, Play, Pause, Edit, Trash2, CheckCircle, XCircle, Clock } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Badge from './ui/Badge'
import Modal from './ui/Modal'

export default function DeploymentPipeline() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  const pipelines = [
    {
      id: '1',
      name: 'Production Deployment',
      repository: 'github.com/company/api-service',
      branch: 'main',
      status: 'success',
      lastRun: '2 hours ago',
      duration: '3m 24s',
      stages: ['Build', 'Test', 'Deploy to Staging', 'Deploy to Production']
    },
    {
      id: '2',
      name: 'Staging Pipeline',
      repository: 'github.com/company/frontend-app',
      branch: 'develop',
      status: 'running',
      lastRun: '5 minutes ago',
      duration: '2m 15s',
      stages: ['Build', 'Test', 'Deploy to Staging']
    },
    {
      id: '3',
      name: 'Feature Branch Testing',
      repository: 'github.com/company/auth-service',
      branch: 'feature/oauth-integration',
      status: 'failed',
      lastRun: '1 hour ago',
      duration: '1m 42s',
      stages: ['Build', 'Test']
    }
  ]

  const recentDeployments = [
    { pipeline: 'Production Deployment', status: 'success', user: 'john.doe@company.com', time: '2h ago', commit: 'a3f5c21' },
    { pipeline: 'Staging Pipeline', status: 'running', user: 'jane.smith@company.com', time: '5m ago', commit: 'b8d2e45' },
    { pipeline: 'Feature Branch Testing', status: 'failed', user: 'bob.jones@company.com', time: '1h ago', commit: 'c9f1a67' },
    { pipeline: 'Production Deployment', status: 'success', user: 'alice.wilson@company.com', time: '4h ago', commit: '5e8b3f2' },
  ]

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Deployment Pipeline</h1>
          <p className="text-gray-600 mt-1">Build and deploy with CI/CD workflows</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <Plus size={20} className="mr-2" aria-hidden="true" />
          Create Pipeline
        </Button>
      </div>

      {/* Pipeline Cards */}
      <div className="grid grid-cols-1 gap-6">
        {pipelines.map((pipeline) => (
          <Card key={pipeline.id}>
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary-50 rounded-lg">
                    <GitBranch className="text-primary-600" size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{pipeline.name}</h3>
                    <p className="text-sm text-gray-600">{pipeline.repository}</p>
                  </div>
                </div>
                <Badge
                  variant={
                    pipeline.status === 'success' ? 'success' :
                    pipeline.status === 'running' ? 'info' :
                    'error'
                  }
                >
                  {pipeline.status === 'success' && <CheckCircle size={14} className="mr-1" aria-hidden="true" />}
                  {pipeline.status === 'running' && <Clock size={14} className="mr-1" aria-hidden="true" />}
                  {pipeline.status === 'failed' && <XCircle size={14} className="mr-1" aria-hidden="true" />}
                  {pipeline.status}
                </Badge>
              </div>

              {/* Pipeline Stages */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-2">
                {pipeline.stages.map((stage, index) => (
                  <div key={index} className="flex items-center">
                    <div className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded-md whitespace-nowrap">
                      <div className={`w-3 h-3 rounded-full ${
                        pipeline.status === 'success' ? 'bg-green-500' :
                        pipeline.status === 'running' && index === 1 ? 'bg-blue-500 animate-pulse' :
                        pipeline.status === 'failed' && index === 1 ? 'bg-red-500' :
                        'bg-gray-300'
                      }`} />
                      <span className="text-sm font-medium text-gray-700">{stage}</span>
                    </div>
                    {index < pipeline.stages.length - 1 && (
                      <div className="w-8 h-0.5 bg-gray-300 mx-1" />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-600 space-x-4">
                  <span><span className="font-medium">Branch:</span> {pipeline.branch}</span>
                  <span><span className="font-medium">Last run:</span> {pipeline.lastRun}</span>
                  <span><span className="font-medium">Duration:</span> {pipeline.duration}</span>
                </div>
                <div className="flex space-x-2">
                  <Button variant="primary" size="sm" title="Run pipeline">
                    <Play size={16} className="mr-1" aria-hidden="true" />
                    Run
                  </Button>
                  <Button variant="secondary" size="sm" title="Edit pipeline">
                    <Edit size={16} aria-hidden="true" />
                  </Button>
                  <Button variant="danger" size="sm" title="Delete pipeline">
                    <Trash2 size={16} aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Deployments */}
      <Card title="Recent Deployments">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Pipeline</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Commit</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentDeployments.map((deployment, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{deployment.pipeline}</td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={
                        deployment.status === 'success' ? 'success' :
                        deployment.status === 'running' ? 'info' :
                        'error'
                      }
                    >
                      {deployment.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{deployment.user}</td>
                  <td className="px-4 py-3">
                    <code className="text-sm bg-gray-100 px-2 py-1 rounded">{deployment.commit}</code>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">{deployment.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Create Pipeline Modal */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create Pipeline" size="lg">
        <form className="space-y-4">
          <div>
            <label htmlFor="pipeline-name" className="block text-sm font-medium text-gray-700 mb-1">
              Pipeline Name
            </label>
            <input
              id="pipeline-name"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., Production Deployment"
            />
          </div>

          <div>
            <label htmlFor="repository" className="block text-sm font-medium text-gray-700 mb-1">
              Repository URL
            </label>
            <input
              id="repository"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., github.com/company/service"
            />
          </div>

          <div>
            <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-1">
              Branch
            </label>
            <input
              id="branch"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., main"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pipeline Stages
            </label>
            <div className="space-y-2">
              <div className="flex items-center">
                <input id="stage-build" type="checkbox" defaultChecked className="mr-2" />
                <label htmlFor="stage-build" className="text-sm text-gray-700">Build</label>
              </div>
              <div className="flex items-center">
                <input id="stage-test" type="checkbox" defaultChecked className="mr-2" />
                <label htmlFor="stage-test" className="text-sm text-gray-700">Run Tests</label>
              </div>
              <div className="flex items-center">
                <input id="stage-scan" type="checkbox" className="mr-2" />
                <label htmlFor="stage-scan" className="text-sm text-gray-700">Security Scan</label>
              </div>
              <div className="flex items-center">
                <input id="stage-staging" type="checkbox" defaultChecked className="mr-2" />
                <label htmlFor="stage-staging" className="text-sm text-gray-700">Deploy to Staging</label>
              </div>
              <div className="flex items-center">
                <input id="stage-prod" type="checkbox" className="mr-2" />
                <label htmlFor="stage-prod" className="text-sm text-gray-700">Deploy to Production</label>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="cluster-target" className="block text-sm font-medium text-gray-700 mb-1">
              Target Cluster
            </label>
            <select
              id="cluster-target"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option>prod-us-east-1</option>
              <option>prod-eu-west-1</option>
              <option>staging-us-east-1</option>
              <option>dev-us-east-1</option>
            </select>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsCreateModalOpen(false)}>
              Create Pipeline
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
