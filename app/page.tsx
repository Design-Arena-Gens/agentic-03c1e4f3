'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Dashboard from '@/components/Dashboard'
import ClusterManagement from '@/components/ClusterManagement'
import DeploymentPipeline from '@/components/DeploymentPipeline'
import MonitoringLogs from '@/components/MonitoringLogs'
import RBAC from '@/components/RBAC'
import ConfigManagement from '@/components/ConfigManagement'
import ContainerRegistry from '@/components/ContainerRegistry'
import Documentation from '@/components/Documentation'

export default function Home() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'clusters':
        return <ClusterManagement />
      case 'pipelines':
        return <DeploymentPipeline />
      case 'monitoring':
        return <MonitoringLogs />
      case 'rbac':
        return <RBAC />
      case 'config':
        return <ConfigManagement />
      case 'registry':
        return <ContainerRegistry />
      case 'docs':
        return <Documentation />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-y-auto bg-gray-50">
        {renderView()}
      </main>
    </div>
  )
}
