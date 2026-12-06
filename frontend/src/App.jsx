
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
      status: 'Created',
    },
    {
      id: 'SHA12250624164501771',
      date: '2024-06-25 05:30:00 am',
      venue: 'test mobile as',
      users: 1,
      block: 'Test Block',
      panchayat: 'Test panchayat',
      village: 'Test village',
      status: 'Created',
    },
    {
      id: 'SHE023310723161353727',
      date: '2023-07-31 05:30:00 am',
      venue: 'Testing',
      users: 1,
      block: 'Satya School',
      panchayat: 'Satya School',
      village: 'Satya School',
      status: 'Created',
    },
  ])

  const [mode, setMode] = useState('list')
  const [selected, setSelected] = useState(null)

  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    block: '',
    panchayat: '',
    village: '',
    users: 0,
    venue: '',
    status: 'Created',
  })

  const updateField = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const openAdd = () => {
    setForm({
      date: new Date().toISOString().slice(0, 10),
      block: '',
      panchayat: '',
      village: '',
      users: 0,
      venue: '',
      status: 'Created',
    })
    setMode('add')
  }

  const openView = (row) => {
    setSelected(row)
    setMode('view')
  }

  const saveScreening = () => {
    if (!form.date || !form.venue.trim()) {
      alert('Please enter Screening Date and Venue Name.')
      return
    }

    if (mode === 'add') {
      const newRow = {
        ...form,
        id: `SCR${Date.now()}`,
        users: Number(form.users),
        date: `${form.date} 05:30:00 am`,
      }

      setRows(prev => [newRow, ...prev])
    }

    setMode('list')
  }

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

  const fieldStyle = {
    width: '100%',
    height: '44px',
    padding: '0 12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    boxSizing: 'border-box',
    background: '#fff',
    color: '#263746',
    fontSize: '14px',
  }

  const labelStyle = {
    display: 'block',
    marginBottom: '10px',
    color: '#59636d',
    fontSize: '12px',
    fontWeight: 700,
  }

  const inputField = (label, name, type = 'text') => (
    <div style={{ marginBottom: '20px' }}>
      <label style={labelStyle}>{label}</label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={updateField}
        style={fieldStyle}
        readOnly={mode === 'view'}
      />
    </div>
  )

  const formContent = (
    <>
      <div style={{ marginBottom: '20px' }}>
        <label style={labelStyle}>SCREENING DATE</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={updateField}
          readOnly={mode === 'view'}
          style={fieldStyle}
        />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '16px',
      }}>
        {inputField('SELECT YOUR BLOCK/KEBELE', 'block')}
        {inputField('SELECT YOUR PANCHAYAT/GOT', 'panchayat')}
        {inputField('SELECT YOUR VILLAGE/GOT', 'village')}
        {inputField('NO. OF SERVICE USERS', 'users', 'number')}
        {inputField('VENUE NAME', 'venue')}

        <div style={{ marginBottom: '20px' }}>
          <label style={labelStyle}>STATUS</label>
          <select
            name="status"
            value={form.status}
            onChange={updateField}
            disabled={mode === 'view'}
            style={fieldStyle}
          >
            <option value="Created">Created</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>
    </>
  )

  return (
    <div style={{
      padding: '25px',
      background: '#f0f3fa',
      minHeight: '75vh',
    }}>
      <div style={{
        background: '#10466d',
        color: '#fff',
        padding: '20px',
        borderRadius: '8px 8px 0 0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <h3>
          {mode === 'list' ? 'Screening Detail' :
            mode === 'add' ? 'Screening Header' : 'Screening Detail'}
        </h3>

        <div style={{ display: 'flex', gap: '10px' }}>
          {mode === 'list' ? (
            <>
              <button onClick={openAdd} style={headerButton}>+</button>
              <button onClick={() => setSearch('')} style={headerButton}>↻</button>
            </>
          ) : (
            <button onClick={() => setMode('list')} style={headerButton}>←</button>
          )}
        </div>
      </div>

      <div style={{
        background: '#fff',
        padding: '25px',
        borderRadius: '0 0 8px 8px',
      }}>
        {mode === 'list' ? (
          <>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '15px',
              flexWrap: 'wrap',
              gap: '12px',
            }}>
              <label>
                SHOW ENTRIES{' '}
                <select
                  value={entries}
                  onChange={e => setEntries(Number(e.target.value))}
                  style={{ padding: '10px', borderRadius: '7px' }}
                >
                  {[10, 25, 50, 100].map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>

              <input
                placeholder="Search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                }}
              />
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                minWidth: '900px',
                borderCollapse: 'collapse',
              }}>
                <thead style={{ background: '#e7f0f7' }}>
                  <tr>
                    {['ID', 'DATE', 'VENUE', 'NO. OF SERVICE USERS',
                      'BLOCK', 'PANCHAYAT', 'VILLAGE', ''].map((heading, i) => (
                      <th key={i} style={{
                        padding: '15px',
                        textAlign: 'left',
                        color: '#536477',
                        fontSize: '12px',
                        whiteSpace: 'nowrap',
                      }}>
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {filteredRows.slice(0, entries).map(row => (
                    <tr key={row.id} style={{
                      borderBottom: '1px solid #ddd',
                    }}>
                      <td style={{ padding: '17px' }}>
                        <button
                          onClick={() => openView(row)}
                          style={{
                            border: 0,
                            background: 'transparent',
                            color: '#174d75',
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          {row.id}
                        </button>
                      </td>
                      <td>{row.date}</td>
                      <td>{row.venue}</td>
                      <td>{row.users}</td>
                      <td>{row.block}</td>
                      <td>{row.panchayat}</td>
                      <td>{row.village}</td>
                      <td>
                        <button
                          onClick={() => deleteRow(row.id)}
                          style={{
                            border: 0,
                            background: 'transparent',
                            color: '#b42318',
                            cursor: 'pointer',
                          }}
                        >
                          🗑
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredRows.length === 0 && (
                    <tr>
                      <td colSpan="8" style={{
                        padding: '25px',
                        textAlign: 'center',
                      }}>
                        No records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p style={{ color: '#687789', marginTop: '20px' }}>
              Showing {filteredRows.length ? 1 : 0} to{' '}
              {Math.min(filteredRows.length, entries)} of {filteredRows.length} entries
            </p>
          </>
        ) : (
          <>
            {mode === 'view' && (
              <div style={{
                background: '#e7f0f7',
                padding: '14px',
                marginBottom: '25px',
                borderRadius: '8px',
                color: '#174d75',
                fontWeight: 600,
              }}>
                Screening Header
              </div>
            )}

            {formContent}

            {mode === 'view' && (
              <>
                <div style={{
                  background: '#dcecf7',
                  padding: '10px',
                  borderRadius: '8px',
                  color: '#23638f',
                  marginBottom: '15px',
                }}>
                  ● System Information
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                }}>
                  {inputField('CREATED BY', 'createdBy')}
                  {inputField('MODIFIED BY', 'modifiedBy')}
                </div>
              </>
            )}

            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '10px',
              marginTop: '15px',
            }}>
              <button
                onClick={() => setMode('list')}
                style={footerButton}
              >
                {mode === 'view' ? 'Back' : 'Close'}
              </button>

              {mode === 'add' && (
                <button onClick={saveScreening} style={saveButton}>
                  Save
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

const headerButton = {
  padding: '9px 15px',
  background: '#28648c',
  color: '#fff',
  border: '1px solid #6590ae',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '20px',
}

const footerButton = {
  padding: '12px 25px',
  background: '#fff',
  border: '1px solid #d1d5db',
  borderRadius: '8px',
  cursor: 'pointer',
}

const saveButton = {
  ...footerButton,
  background: '#198754',
  color: '#fff',
  border: '1px solid #198754',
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

        <Route
          path="/service-user/create"
          element={<ServiceUserForm />}
        />

        <Route
          path="/master/medical-chart"
          element={<MedicalChartPage />}
        />

        <Route
          path="/master/question"
          element={<QuestionPage />}
        />

        {Object.keys(TABLES)
          .filter(key => key !== 'screening')
          .map(key => (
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
