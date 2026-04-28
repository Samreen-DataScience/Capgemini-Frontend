import React from 'react'
import { Link,Outlet } from 'react-router-dom'
import './Dashboard.css'

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <h1 className="dashboard-title">This is the Dashboard Page</h1>

      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <Link className="dashboard-link" to="users">Users</Link>
          <Link className="dashboard-link" to="settings">Settings</Link>
        </aside>

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Dashboard
