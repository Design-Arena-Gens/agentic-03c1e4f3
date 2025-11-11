'use client'

import { BookOpen, FileText, Video, HelpCircle, ExternalLink, Search } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

export default function Documentation() {
  const gettingStarted = [
    { title: 'Installation Guide', description: 'Set up your Kubernetes cluster and install the platform', time: '10 min' },
    { title: 'Quick Start Tutorial', description: 'Deploy your first application in minutes', time: '15 min' },
    { title: 'Architecture Overview', description: 'Understand the platform architecture and components', time: '20 min' }
  ]

  const guides = [
    { category: 'Cluster Management', title: 'Creating and Scaling Clusters', description: 'Learn how to create, configure, and scale Kubernetes clusters' },
    { category: 'Deployment', title: 'CI/CD Pipeline Setup', description: 'Configure automated deployment pipelines with GitOps' },
    { category: 'Monitoring', title: 'Setting Up Alerts', description: 'Configure monitoring alerts and log aggregation' },
    { category: 'Security', title: 'RBAC Best Practices', description: 'Implement role-based access control for your team' },
    { category: 'Configuration', title: 'GitOps Workflow', description: 'Manage Kubernetes configurations with Git' },
    { category: 'Registry', title: 'Container Image Management', description: 'Push, scan, and manage container images' }
  ]

  const apiDocs = [
    { endpoint: 'GET /api/clusters', description: 'List all clusters' },
    { endpoint: 'POST /api/clusters', description: 'Create a new cluster' },
    { endpoint: 'GET /api/deployments', description: 'List all deployments' },
    { endpoint: 'POST /api/pipelines', description: 'Create a deployment pipeline' },
    { endpoint: 'GET /api/logs', description: 'Fetch application logs' }
  ]

  const resources = [
    { title: 'Kubernetes Official Documentation', url: 'kubernetes.io/docs', type: 'external' },
    { title: 'Prometheus Monitoring Guide', url: 'prometheus.io/docs', type: 'external' },
    { title: 'GitOps Principles', url: 'gitops.tech', type: 'external' },
    { title: 'Docker Best Practices', url: 'docs.docker.com', type: 'external' }
  ]

  const faqs = [
    {
      question: 'How do I upgrade my Kubernetes cluster?',
      answer: 'Navigate to Cluster Management, select your cluster, and click the Upgrade button. The platform will guide you through the upgrade process with minimal downtime.'
    },
    {
      question: 'Can I integrate with my existing CI/CD tools?',
      answer: 'Yes, the platform supports integration with popular CI/CD tools like Jenkins, GitLab CI, and GitHub Actions through webhooks and API endpoints.'
    },
    {
      question: 'How are secrets managed?',
      answer: 'Secrets are encrypted at rest and can be managed through the Configuration Management section. We support Kubernetes Secrets and integration with external secret managers.'
    },
    {
      question: 'What monitoring tools are supported?',
      answer: 'The platform includes built-in integration with Prometheus for metrics and Elasticsearch for log aggregation. Custom monitoring solutions can also be configured.'
    }
  ]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Documentation & Support</h1>
        <p className="text-gray-600 mt-1">Everything you need to get started and succeed</p>
      </div>

      {/* Search */}
      <Card>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} aria-hidden="true" />
          <input
            type="text"
            placeholder="Search documentation..."
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-base"
            aria-label="Search documentation"
          />
        </div>
      </Card>

      {/* Getting Started */}
      <Card title="Getting Started">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {gettingStarted.map((item, index) => (
            <button
              key={index}
              className="text-left p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <div className="flex items-start justify-between mb-2">
                <BookOpen className="text-primary-600 flex-shrink-0" size={24} aria-hidden="true" />
                <span className="text-xs text-gray-500">{item.time}</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* User Guides */}
      <Card title="User Guides">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {guides.map((guide, index) => (
            <button
              key={index}
              className="text-left p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-primary-600 uppercase">{guide.category}</span>
                <FileText className="text-gray-400" size={18} aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{guide.title}</h3>
              <p className="text-sm text-gray-600">{guide.description}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* API Documentation */}
      <Card title="API Documentation">
        <div className="space-y-2">
          {apiDocs.map((api, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex-1">
                <code className="text-sm font-mono text-gray-900 font-semibold">{api.endpoint}</code>
                <p className="text-sm text-gray-600 mt-1">{api.description}</p>
              </div>
              <Button variant="ghost" size="sm">
                View
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-200">
          <Button variant="primary">
            <ExternalLink size={16} className="mr-2" aria-hidden="true" />
            View Full API Reference
          </Button>
        </div>
      </Card>

      {/* Resources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="External Resources">
          <div className="space-y-3">
            {resources.map((resource, index) => (
              <a
                key={index}
                href={`https://${resource.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <div className="flex items-center">
                  <ExternalLink className="text-primary-600 mr-3 flex-shrink-0" size={18} aria-hidden="true" />
                  <div>
                    <p className="font-medium text-gray-900">{resource.title}</p>
                    <p className="text-sm text-gray-600">{resource.url}</p>
                  </div>
                </div>
                <ExternalLink className="text-gray-400" size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </Card>

        <Card title="Video Tutorials">
          <div className="space-y-3">
            <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-primary-500">
              <div className="flex items-center mb-2">
                <Video className="text-primary-600 mr-3" size={20} aria-hidden="true" />
                <span className="text-xs text-gray-500">15:30</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Platform Overview</h3>
              <p className="text-sm text-gray-600">A comprehensive walkthrough of all features</p>
            </button>

            <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-primary-500">
              <div className="flex items-center mb-2">
                <Video className="text-primary-600 mr-3" size={20} aria-hidden="true" />
                <span className="text-xs text-gray-500">8:45</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Deploying Your First App</h3>
              <p className="text-sm text-gray-600">Step-by-step deployment tutorial</p>
            </button>

            <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-primary-500">
              <div className="flex items-center mb-2">
                <Video className="text-primary-600 mr-3" size={20} aria-hidden="true" />
                <span className="text-xs text-gray-500">12:20</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Monitoring & Troubleshooting</h3>
              <p className="text-sm text-gray-600">Learn to monitor and debug applications</p>
            </button>
          </div>
        </Card>
      </div>

      {/* FAQs */}
      <Card title="Frequently Asked Questions">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="group">
              <summary className="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 list-none">
                <div className="flex items-center">
                  <HelpCircle className="text-primary-600 mr-3 flex-shrink-0" size={20} aria-hidden="true" />
                  <span className="font-medium text-gray-900">{faq.question}</span>
                </div>
                <svg
                  className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="mt-2 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </Card>

      {/* Support Contact */}
      <Card title="Need More Help?">
        <div className="text-center py-6">
          <p className="text-gray-700 mb-4">
            Can't find what you're looking for? Our support team is here to help.
          </p>
          <div className="flex justify-center space-x-4">
            <Button variant="primary">
              Contact Support
            </Button>
            <Button variant="secondary">
              Community Forum
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
