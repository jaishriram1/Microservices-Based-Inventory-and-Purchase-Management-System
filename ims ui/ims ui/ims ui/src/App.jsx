import { useState } from 'react'
import './App.css'
import PurchaseOrder from './PurchaseOrder'
import PurchaseReports from './PurchaseReports'

function App() {
  const [page, setPage] = useState('home')

  if (page === 'purchase') {
    return <PurchaseOrder onBack={() => setPage('home')} />
  }

  if (page === 'reports') {
    return <PurchaseReports onBack={() => setPage('home')} />
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Glory Textiles</h1>
        <h2><marquee>Inventory Management System</marquee></h2>
      </header>

      <main className="main">
        <div className="card">
          <h1>Welcome</h1>
          <p>
            Manage purchase orders and view purchase reports
            from one place.
          </p>

          <div className="buttons">
            <button
              className="primary-button"
              onClick={() => setPage('purchase')}
            >
              Enter Purchase Order
            </button>

            <button
              className="secondary-button"
              onClick={() => setPage('reports')}
            >
              Purchase Reports
            </button>
          </div>
        </div>
      </main>

      <footer className="footer">
        Inventory Management System
      </footer>
    </div>
  )
}

export default App