
import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import Login from './pages/auth/Login.jsx'
import ForgotPassword from './pages/auth/ForgotPassword.jsx'
import AppLayout from './components/layout/AppLayout.jsx'
import Home from './pages/Home.jsx'
import TablePage from './pages/TablePage.jsx'
import MedicalChartPage from './pages/MedicalChartPage.jsx'
import QuestionPage from './pages/QuestionPage.jsx'
import ServiceUserForm from './pages/serviceuser/ServiceUserForm.jsx'
import DashboardPage from './pages/dashboard/DashboardPage.jsx'
import { TABLES } from './utils/tableConfig.js'

// Screening List Page
function ScreeningPage() {
  const [search, setSearch] = useState('')
  const [entries, setEntries] = useState(10)

  const [rows, setRows] = useState([
    {
      id: 'SHA12260624160157697',
      date: '2024-06-26 05:30:00 am',
      venue: 'bala block change',
      users: 1,
      block: 'Test Block',
      panchayat: 'Test panchayat',
      village: 'Test village',
    },
    {
      id: 'SHA12250624164501771',
      date: '2024-06-25 05:30:00 am',
      venue: 'test mobile as',
      users: 1,
      block: 'Test Block',
      panchayat: 'Test panchayat',
      village: 'Test village',
    },
    {
      id: 'SHE023310723161353727',
      date: '2023-07-31 05:30:00 am',
      venue: 'Testing',
      users: 1,
      block: 'Satya School',
      panchayat: 'Satya School',
      village: 'Satya School',
    },
  ])

  const filteredRows = rows.filter(row =>
    Object.values(row).some(value =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  )

  const deleteRow = (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      setRows(prev => prev.filter(row => row.id !== id))
    }
  }

  return (
    <div style={{ padding: '25px', background: '#f0f3fa', minHeight: '75vh' }}>
      <div style={{
        background: '#10466d',
        color: '#fff',
        padding: '20px',
        borderRadius: '8px 8px 0 0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h3>Screening Detail</h3>
        <div>
          <button
            onClick={() => window.location.href = '/screening'}
            style={{ padding: '10px 15px', marginRight: '10px', cursor: 'pointer' }}
          >
            +
          </button>
          <button
            onClick={() => setSearch('')}
            style={{ padding: '10px 15px', cursor: 'pointer' }}
          >
            ↻
          </button>
        </div>
      </div>

      <div style={{
        background: '#fff',
        padding: '25px',
        borderRadius: '0 0 8px 8px',
        overflowX: 'auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '15px'
        }}>
          <label>
            SHOW ENTRIES{' '}
            <select
              value={entries}
              onChange={e => setEntries(Number(e.target.value))}
            >
              {[10, 25, 50, 100].map(number => (
                <option key={number} value={number}>{number}</option>
              ))}
            </select>
          </label>

          <input
            placeholder="Search"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '900px' }}>
          <thead style={{ background: '#e7f0f7' }}>
            <tr>
              {['ID', 'DATE', 'VENUE', 'NO. OF SERVICE USERS', 'BLOCK', 'PANCHAYAT', 'VILLAGE', ''].map((heading, index) => (
                <th key={index} style={{ padding: '15px', textAlign: 'left', color: '#536477' }}>
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredRows.slice(0, entries).map(row => (
              <tr key={row.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '17px' }}>
                  <strong style={{ color: '#174d75' }}>{row.id}</strong>
                </td>
                <td>{row.date}</td>
                <td>{row.venue}</td>
                <td>{row.users}</td>
                <td>{row.block}</td>
                <td>{row.panchayat}</td>
                <td>{row.village}</td>
                <td>
                  <button onClick={() => deleteRow(row.id)}>🗑</button>
                </td>
              </tr>
            ))}

            {filteredRows.length === 0 && (
              <tr>
                <td colSpan="8" style={{ padding: '25px', textAlign: 'center' }}>
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <p style={{ color: '#687789', marginTop: '20px' }}>
          Showing 1 to {Math.min(filteredRows.length, entries)} of {filteredRows.length} entries
        </p>
      </div>
    </div>
  )
}

// Home Back Guard
function HomeWithBackGuard() {
  useEffect(() => {
    const keepHomePage = (event) => {
      event.stopImmediatePropagation()

      window.history.pushState(
        { homeGuard: true },
        '',
        window.location.pathname + window.location.search
      )
    }

    window.history.pushState(
      { homeGuard: true },
      '',
      window.location.pathname + window.location.search
    )

    window.addEventListener('popstate', keepHomePage, true)

    return () => {
      window.removeEventListener('popstate', keepHomePage, true)
    }
  }, [])

  return <Home />
}

// Main App
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route element={<AppLayout />}>
        <Route path="/home" element={<HomeWithBackGuard />} />

        <Route path="/screening" element={<ScreeningPage />} />

        <Route path="/service-user/create" element={<ServiceUserForm />} />

        <Route
          path="/master/medical-chart"
          element={<MedicalChartPage />}
        />

        <Route
          path="/master/question"
          element={<QuestionPage />}
        />

        {Object.keys(TABLES).map((key) => (
          <Route
            key={key}
            path={`/${key}`}
            element={<TablePage configKey={key} />}
          />
        ))}

        <Route
          path="/dashboard/:name"
          element={<DashboardPage />}
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />
    </Routes>
  )
}
