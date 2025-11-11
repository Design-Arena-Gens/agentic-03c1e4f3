'use client'

import { useState } from 'react'
import { Plus, Shield, Users, Edit, Trash2, Key, UserPlus } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Badge from './ui/Badge'
import Modal from './ui/Modal'

export default function RBAC() {
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false)
  const [isAddRoleModalOpen, setIsAddRoleModalOpen] = useState(false)

  const users = [
    { id: '1', name: 'John Doe', email: 'john.doe@company.com', role: 'Admin', status: 'active', lastActive: '5m ago' },
    { id: '2', name: 'Jane Smith', email: 'jane.smith@company.com', role: 'Developer', status: 'active', lastActive: '2h ago' },
    { id: '3', name: 'Bob Jones', email: 'bob.jones@company.com', role: 'Viewer', status: 'active', lastActive: '1d ago' },
    { id: '4', name: 'Alice Wilson', email: 'alice.wilson@company.com', role: 'Developer', status: 'inactive', lastActive: '7d ago' }
  ]

  const roles = [
    {
      name: 'Admin',
      description: 'Full access to all resources and settings',
      users: 1,
      permissions: ['read', 'write', 'delete', 'manage-users', 'manage-clusters']
    },
    {
      name: 'Developer',
      description: 'Can deploy applications and view logs',
      users: 2,
      permissions: ['read', 'write', 'deploy', 'view-logs']
    },
    {
      name: 'Viewer',
      description: 'Read-only access to resources',
      users: 1,
      permissions: ['read', 'view-logs']
    }
  ]

  const permissions = [
    { name: 'read', description: 'View resources and configurations' },
    { name: 'write', description: 'Create and modify resources' },
    { name: 'delete', description: 'Delete resources' },
    { name: 'deploy', description: 'Deploy applications to clusters' },
    { name: 'manage-users', description: 'Add, edit, and remove users' },
    { name: 'manage-clusters', description: 'Create and manage clusters' },
    { name: 'view-logs', description: 'Access application and system logs' }
  ]

  const auditLogs = [
    { user: 'john.doe@company.com', action: 'Created cluster', resource: 'prod-us-east-1', timestamp: '2025-11-10 14:20:15' },
    { user: 'jane.smith@company.com', action: 'Deployed application', resource: 'api-gateway', timestamp: '2025-11-10 14:15:42' },
    { user: 'john.doe@company.com', action: 'Added user', resource: 'alice.wilson@company.com', timestamp: '2025-11-10 13:45:28' },
    { user: 'bob.jones@company.com', action: 'Viewed logs', resource: 'payment-service', timestamp: '2025-11-10 13:30:10' }
  ]

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Access Control (RBAC)</h1>
        <p className="text-gray-600 mt-1">Manage users, roles, and permissions</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Users</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">4</p>
              <p className="text-sm text-green-600 mt-1">3 active</p>
            </div>
            <div className="p-3 bg-primary-50 rounded-lg">
              <Users className="text-primary-600" size={24} aria-hidden="true" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Roles</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">3</p>
              <p className="text-sm text-gray-600 mt-1">Custom roles</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Shield className="text-blue-600" size={24} aria-hidden="true" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Permissions</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">7</p>
              <p className="text-sm text-gray-600 mt-1">Available</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Key className="text-green-600" size={24} aria-hidden="true" />
            </div>
          </div>
        </Card>
      </div>

      {/* Users Management */}
      <Card title="Users">
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => setIsAddUserModalOpen(true)}>
              <UserPlus size={18} className="mr-2" aria-hidden="true" />
              Add User
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">User</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Role</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Last Active</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{user.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{user.email}</td>
                    <td className="px-4 py-3">
                      <Badge variant="info">{user.role}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={user.status === 'active' ? 'success' : 'default'}>
                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{user.lastActive}</td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <Button variant="ghost" size="sm" title="Edit user">
                        <Edit size={16} aria-hidden="true" />
                      </Button>
                      <Button variant="ghost" size="sm" title="Delete user">
                        <Trash2 size={16} aria-hidden="true" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* Roles Management */}
      <Card title="Roles & Permissions">
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => setIsAddRoleModalOpen(true)}>
              <Plus size={18} className="mr-2" aria-hidden="true" />
              Create Role
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map((role) => (
              <div key={role.name} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{role.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{role.description}</p>
                  </div>
                  <Badge variant="default">{role.users} users</Badge>
                </div>

                <div className="space-y-2 mb-4">
                  <p className="text-xs font-medium text-gray-600 uppercase">Permissions</p>
                  <div className="flex flex-wrap gap-1">
                    {role.permissions.map((permission) => (
                      <span
                        key={permission}
                        className="inline-block px-2 py-1 text-xs bg-primary-50 text-primary-700 rounded"
                      >
                        {permission}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-3 border-t border-gray-200">
                  <Button variant="ghost" size="sm" title="Edit role">
                    <Edit size={16} className="mr-1" aria-hidden="true" />
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm" title="Delete role">
                    <Trash2 size={16} aria-hidden="true" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Audit Logs */}
      <Card title="Audit Logs">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Action</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Resource</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {auditLogs.map((log, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm text-gray-900">{log.user}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{log.action}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{log.resource}</td>
                  <td className="px-4 py-3 text-xs font-mono text-gray-600">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add User Modal */}
      <Modal isOpen={isAddUserModalOpen} onClose={() => setIsAddUserModalOpen(false)} title="Add User" size="md">
        <form className="space-y-4">
          <div>
            <label htmlFor="user-name" className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              id="user-name"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., John Doe"
            />
          </div>

          <div>
            <label htmlFor="user-email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              id="user-email"
              type="email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., john.doe@company.com"
            />
          </div>

          <div>
            <label htmlFor="user-role" className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              id="user-role"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option>Admin</option>
              <option>Developer</option>
              <option>Viewer</option>
            </select>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsAddUserModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsAddUserModalOpen(false)}>
              Add User
            </Button>
          </div>
        </form>
      </Modal>

      {/* Add Role Modal */}
      <Modal isOpen={isAddRoleModalOpen} onClose={() => setIsAddRoleModalOpen(false)} title="Create Role" size="md">
        <form className="space-y-4">
          <div>
            <label htmlFor="role-name" className="block text-sm font-medium text-gray-700 mb-1">
              Role Name
            </label>
            <input
              id="role-name"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., DevOps Engineer"
            />
          </div>

          <div>
            <label htmlFor="role-description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="role-description"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Describe the role..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Permissions
            </label>
            <div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-md p-3">
              {permissions.map((permission) => (
                <div key={permission.name} className="flex items-start">
                  <input
                    id={`perm-${permission.name}`}
                    type="checkbox"
                    className="mt-1 mr-2"
                  />
                  <label htmlFor={`perm-${permission.name}`} className="text-sm">
                    <div className="font-medium text-gray-900">{permission.name}</div>
                    <div className="text-gray-600">{permission.description}</div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsAddRoleModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => setIsAddRoleModalOpen(false)}>
              Create Role
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
