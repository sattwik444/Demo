import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'

function Dashboard() {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 p-4">
        <h2 className="text-xl font-bold text-blue-400 mb-6">EDU-ORBIT</h2>
        <ul className="space-y-2">
          <li><Link to="/dashboard/admissions">Admissions</Link></li>
          <li><Link to="/dashboard/fees">Fee Collection</Link></li>
          <li><Link to="/dashboard/hostel">Hostel Allocation</Link></li>
          <li><Link to="/dashboard/exams">Examination Records</Link></li>
          <li>
            <details>
              <summary>Library</summary>
              <ul className="ml-4">
                <li><Link to="/dashboard/library/issued">Issued Books</Link></li>
                <li><Link to="/dashboard/library/catalog">Catalog</Link></li>
                <li><Link to="/dashboard/library/fines">Fines</Link></li>
              </ul>
            </details>
          </li>
          <li>
            <details>
              <summary>Student Query</summary>
              <ul className="ml-4">
                <li><Link to="/dashboard/query/feedback">Feedback</Link></li>
                <li><Link to="/dashboard/query/mentor">Mentor</Link></li>
              </ul>
            </details>
          </li>
          <li><Link to="/dashboard/benefits">Benefits</Link></li>
          <li><Link to="/dashboard/materials">Study Materials</Link></li>
          <li><Link to="/dashboard/notifications">Notifications</Link></li>
          <li><Link to="/dashboard/results">Results</Link></li>
        </ul>
      </div>
      {/* Main */}
      <div className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-4">Welcome to EDU-ORBIT</h1>
        <Routes>
          <Route path="results" element={<div>Results with Graph Coming Soon</div>} />
        </Routes>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/dashboard/*" element={<Dashboard />} />
      <Route path="*" element={<div className="p-8">Login Page Coming Soon</div>} />
    </Routes>
  )
}