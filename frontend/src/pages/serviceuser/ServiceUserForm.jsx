import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TABLES } from '../../utils/tableConfig.js'
import { SECTIONS } from './serviceUserFields.js'
import '../../styles/service-user-form.css'

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const pad = (n) => String(n).padStart(2, '0')

const todayIso = () => {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const fmtDate = (iso) => {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]}, ${y}`
}

const calcAge = (iso) => {
  if (!iso) return { y: 0, m: 0, d: 0 }
  const [by, bm, bd] = iso.split('-').map(Number)
  const now = new Date()
  let y = now.getFullYear() - by
  let m = now.getMonth() + 1 - bm
  let d = now.getDate() - bd
  if (d < 0) {
    m -= 1
    d += new Date(now.getFullYear(), now.getMonth(), 0).getDate()
  }
  if (m < 0) {
    y -= 1
    m += 12
  }
  if (y < 0) return { y: 0, m: 0, d: 0 }
  return { y, m, d }
}

const initialValues = () => {
  const v = {}
  SECTIONS.forEach((s) =>
    s.fields.forEach((f) => {
      v[f.k] = f.t === 'checks' ? [] : ''
    })
  )
  v.dateOfAdmission = todayIso()
  v.dob = todayIso()
  v.status = 'Created'
  v.owner = 'Admin User'
  return v
}

const isMissing = (f, v) => {
  if (!f.req) return false
  if (f.when && v[f.when[0]] !== f.when[1]) return false
  const val = v[f.k]
  return Array.isArray(val) ? val.length === 0 : !String(val || '').trim()
}

/* ---------- small field widgets ---------- */

function DateField({ value, onChange, invalid }) {
  const ref = useRef(null)
  return (
    <div className="suf-date">
      <input
        className={`suf-input suf-date-text${invalid ? ' suf-invalid' : ''}`}
        value={fmtDate(value)}
        readOnly
        onClick={() => ref.current?.showPicker?.()}
      />
      <input
        ref={ref}
        type="date"
        className="suf-date-native"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        tabIndex={-1}
      />
    </div>
  )
}

function SearchField({ value, onChange, source, invalid }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')

  const options = useMemo(() => {
    const rows = source ? TABLES[source]?.rows || [] : []
    return [...new Set(rows.map((r) => r[1]))]
  }, [source])

  const shown = options.filter((o) => o.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="suf-search">
      <input
        className={`suf-input suf-search-input${invalid ? ' suf-invalid' : ''}`}
        placeholder="Search..."
        value={open ? q : value}
        onFocus={() => {
          setQ('')
          setOpen(true)
        }}
        onChange={(e) => {
          setQ(e.target.value)
          setOpen(true)
        }}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
      />
      <button type="button" className="suf-search-btn" tabIndex={-1} aria-label="Search">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <circle cx="10" cy="10" r="7" />
          <line x1="15" y1="15" x2="22" y2="22" />
        </svg>
      </button>

      {open && (
        <div className="suf-options">
          {shown.length ? (
            shown.map((o) => (
              <button
                type="button"
                key={o}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onChange(o)
                  setOpen(false)
                }}
              >
                {o}
              </button>
            ))
          ) : (
            <div className="suf-no-options">No records found</div>
          )}
        </div>
      )}
    </div>
  )
}

function FieldControl({ f, values, setValue, invalid }) {
  const value = values[f.k]

  switch (f.t) {
    case 'select':
      return (
        <select
          className={`suf-input suf-select${invalid ? ' suf-invalid' : ''}${value ? ' suf-has-value' : ''}`}
          value={value}
          onChange={(e) => setValue(f.k, e.target.value)}
        >
          {f.k !== 'status' && <option value="">Choose your option</option>}
          {f.opts.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      )

    case 'radio':
      return (
        <div className={`suf-radio-group${invalid ? ' suf-invalid-box' : ''}`}>
          {f.opts.map((o) => (
            <label key={o} className="suf-radio">
              <input
                type="radio"
                name={f.k}
                checked={value === o}
                onChange={() => setValue(f.k, o)}
              />
              <span>{o}</span>
            </label>
          ))}
        </div>
      )

    case 'checks':
      return (
        <div className={`suf-checks${invalid ? ' suf-invalid-box' : ''}`}>
          {f.opts.map((o) => (
            <label key={o} className="suf-check">
              <input
                type="checkbox"
                checked={value.includes(o)}
                onChange={() =>
                  setValue(
                    f.k,
                    value.includes(o) ? value.filter((x) => x !== o) : [...value, o]
                  )
                }
              />
              <span>{o}</span>
            </label>
          ))}
        </div>
      )

    case 'date':
      return (
        <DateField
          value={value}
          invalid={invalid}
          onChange={(v) => setValue(f.k, v)}
        />
      )

    case 'search':
      return (
        <SearchField
          value={value}
          source={f.src}
          invalid={invalid}
          onChange={(v) => setValue(f.k, v)}
        />
      )

    case 'owner':
      return (
        <div className="suf-search">
          <input className="suf-input suf-search-input suf-readonly" value={value} readOnly />
          <button type="button" className="suf-search-btn suf-search-btn-off" tabIndex={-1} aria-label="Search">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <circle cx="10" cy="10" r="7" />
              <line x1="15" y1="15" x2="22" y2="22" />
            </svg>
          </button>
        </div>
      )

    case 'age': {
      const a = calcAge(values.dob)
      const text = f.k === 'age' ? String(a.y) : `${a.y} year, ${a.m} month, and ${a.d} day`
      return <input className="suf-input" value={text} readOnly />
    }

    default:
      return (
        <input
          className={`suf-input${invalid ? ' suf-invalid' : ''}`}
          value={value}
          onChange={(e) => setValue(f.k, e.target.value)}
        />
      )
  }
}

/* ---------- main page ---------- */

export default function ServiceUserForm() {
  const navigate = useNavigate()
  const fileRef = useRef(null)

  const [values, setValues] = useState(initialValues)
  const [phone, setPhone] = useState('')
  const [photo, setPhoto] = useState('')
  const [photoErr, setPhotoErr] = useState('')
  const [errors, setErrors] = useState([])
  const [msg, setMsg] = useState(null)
  const [open, setOpen] = useState(() =>
    Object.fromEntries(SECTIONS.map((s) => [s.id, true]))
  )

  const setValue = (k, v) => {
    setValues((prev) => ({ ...prev, [k]: v }))
    setErrors((prev) => prev.filter((e) => e !== k))
  }

  const onPhoto = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type)) {
      setPhotoErr('Please choose a PNG, JPG, WEBP or GIF image.')
      return
    }
    if (file.size > 8 * 1024 * 1024) {
      setPhotoErr('Image must be 8 MB or smaller.')
      return
    }
    setPhotoErr('')
    const reader = new FileReader()
    reader.onload = () => setPhoto(String(reader.result))
    reader.readAsDataURL(file)
  }

  const save = () => {
    const missing = []
    const sectionsToOpen = {}

    SECTIONS.forEach((s) =>
      s.fields.forEach((f) => {
        if (isMissing(f, values)) {
          missing.push(f.k)
          sectionsToOpen[s.id] = true
        }
      })
    )

    setErrors(missing)

    if (missing.length) {
      setOpen((prev) => ({ ...prev, ...sectionsToOpen }))
      setMsg({
        type: 'error',
        text: `Please fill the ${missing.length} required field(s) marked in red.`,
      })
      setTimeout(() => {
        document.querySelector('[data-invalid="1"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 50)
      return
    }

    setMsg({
      type: 'info',
      text: 'All required fields are filled. Backend API for saving a service user is not connected yet.',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const setAll = (state) =>
    setOpen(Object.fromEntries(SECTIONS.map((s) => [s.id, state])))

  const goBack = () => navigate('/service-user')

  return (
    <div className="card suf-card">
      <div className="card-head">
        <span>Service User</span>
        <div className="acts">
          <button className="sq-btn" title="Back" onClick={goBack}>←</button>
        </div>
      </div>

      <div className="card-body">
        <div className="suf-actions">
          <button type="button" className="suf-btn suf-btn-back" onClick={goBack}>Back</button>
          <button type="button" className="suf-btn suf-btn-save" onClick={save}>Save</button>
        </div>

        {msg && <div className={`suf-msg suf-msg-${msg.type}`}>{msg.text}</div>}

        {/* Photo */}
        <div className="suf-photo-box">
          <div className="suf-photo-frame">
            {photo ? (
              <img src={photo} alt="Service user" />
            ) : (
              <div className="suf-photo-default">
                <svg viewBox="0 0 200 200" width="190" height="190" aria-hidden="true">
                  <circle cx="100" cy="100" r="100" fill="#295f8f" />
                  <ellipse cx="100" cy="82" rx="30" ry="38" fill="#fff" stroke="#295f8f" strokeWidth="6" />
                  <path d="M38 178c4-32 32-48 62-48s58 16 62 48a100 100 0 0 1-124 0z" fill="#fff" />
                </svg>
              </div>
            )}
          </div>

          <div className="suf-photo-btns">
            <button type="button" className="suf-btn suf-btn-replace" onClick={() => fileRef.current?.click()}>
              Replace
            </button>
            <button type="button" className="suf-btn suf-btn-clear" onClick={() => { setPhoto(''); setPhotoErr('') }}>
              Clear
            </button>
          </div>

          <div className="suf-photo-hint">PNG, JPG, WEBP or GIF · max 8 MB</div>
          {photoErr && <div className="suf-photo-err">{photoErr}</div>}

          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            hidden
            onChange={onPhoto}
          />
        </div>

        <div className="suf-field suf-phone">
          <label className="suf-label">PRIMARY PHONE NUMBER</label>
          <input className="suf-input" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>

        <div className="suf-expand-row">
          <button type="button" className="suf-btn suf-btn-outline" onClick={() => setAll(true)}>Expand all</button>
          <button type="button" className="suf-btn suf-btn-outline" onClick={() => setAll(false)}>Collapse all</button>
        </div>

        {SECTIONS.map((s) => (
          <section key={s.id} className="suf-section">
            <button
              type="button"
              className="suf-sec-head"
              onClick={() => setOpen((prev) => ({ ...prev, [s.id]: !prev[s.id] }))}
            >
              <span className="suf-sec-dot" />
              <span className="suf-sec-title">{s.title}</span>
              <span className={`suf-sec-arrow${open[s.id] ? '' : ' closed'}`}>⌃</span>
            </button>

            {open[s.id] && (
              <div className="suf-grid">
                {s.fields.map((f) => {
                  const invalid = errors.includes(f.k)
                  return (
                    <div
                      key={f.k}
                      className="suf-field"
                      data-invalid={invalid ? '1' : undefined}
                    >
                      <label className="suf-label">
                        {f.l}
                        {f.req && <span className="suf-star"> *</span>}
                      </label>
                      <FieldControl f={f} values={values} setValue={setValue} invalid={invalid} />
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        ))}

        <div className="suf-actions suf-actions-bottom">
          <button type="button" className="suf-btn suf-btn-back" onClick={goBack}>Back</button>
          <button type="button" className="suf-btn suf-btn-save" onClick={save}>Save</button>
        </div>
      </div>
    </div>
  )
}
