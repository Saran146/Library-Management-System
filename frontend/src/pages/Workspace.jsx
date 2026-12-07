
import React from 'react'
import ActivityFeed from '../components/ActivityFeed'
import WorkspaceChat from '../components/WorkspaceChat'

const Workspace = () => {
  return (
    <div className="page-container compact-workspace">
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-gray-800">
          Workspace
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Live team activities and notifications
        </p>
      </div>

      <div className="workspace-compact-grid">
        <ActivityFeed />
        <WorkspaceChat />
      </div>
    </div>
  )
}

export default Workspace
