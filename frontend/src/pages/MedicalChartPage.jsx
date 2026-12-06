
import { useMemo, useState } from 'react'
import '../styles/medical_chart.css'

const emptyForm = {
  category: '', disability: '', classification: '', problemHead: '', problem: '',
  goal: '', treatment: '', quadrant: '', order: '', scale: '', url: '', gmfm: false, ot: false,
}

const disabilityOptions = [
  'Dwarfism', 'Hearing Impairment', 'Low Vision', 'Intellectual disability',
  'Muscular dystrophy', 'Multiple Disability', 'Speech and Language disorder',
  'Specific learning disability', 'Blindness', 'Autism', 'Cerebral Palsy',
  'Mental Illness', 'Spina Bifida', 'Down Syndrome', 'ADHD', 'Deaf Blindness',
  'Other Orthopedic Disability', 'Polio', 'Spinal Cord Injury', 'Other',
]

const classificationOptions = [
  'CTEV', 'Environmental', 'Equinus deformity', "Erb's Palsy", 'Occupational Therapy',
  'PHYSIOTHERAPY (SB)', 'GMFM', 'Physiotherapy(MUD)', 'Special Education(ID)',
  'Speech', 'Spinal Deformity', 'Torticollis (Wry Neck)', 'Weight Reduction',
  'NIOS 12', 'FACP Caregroup', 'Jewellery Making', 'HouseKeeping', 'Dental Assistant',
  'OBE 12', 'Balance & Coordination', 'Wee-FIM-Functional (above age 3)',
  'Wee-FIM-Functional (0-3 years)', 'Sensory Questionnaire', 'Specific Games Training',
  'Sports Training', 'Psychology', 'OT-Play', 'OT-Socialization', 'OT-Cognitive perceptual',
  'Attending Telephone', 'Basket weaving', 'Biscuit Making', 'Cattle maintenance',
  'Ceramic Making', 'Coconut shell craft product', 'Crafts of Palm Leaves',
  'Crop Preparation', 'FACP 7 to 10 years', 'Finemotor', 'ICF (above6)',
  'Inclusion (above6)', 'Physio(Gross motor above6)', 'Prevoc 15 to 18 years',
  'Voc above 18 years',
]

const seedRows = [
  {
    id: 'MC001', ...emptyForm, category: 'Above 6 years', classification: 'Balance & Coordination',
    problemHead: 'Balance & Coordination', problem: 'Unable to lean forward in sitting',
    goal: 'To lean forward in sitting',
    treatment: 'In sitting position motivate the child to lean forward for the toys using visual cues,physical guidance if needed',
    order: '1', scale: '0-3', createdBy: 'Srinivas K', createdAt: '10th Jul 2023 8:38:14 pm',
    modifiedBy: 'Srinivas K', modifiedAt: '10th Jul 2023 8:38:14 pm',
  },
]

export default function MedicalChartPage() {
  const [rows, setRows] = useState(seedRows)
  const [form, setForm] = useState(emptyForm)
  const [modal, setModal] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')
  const selected = rows.find(row => row.id === selectedId)
  const readOnly = modal === 'view'
  const visibleRows = useMemo(() => rows.filter(row =>
    Object.values(row).some(value => String(value ?? '').toLowerCase().includes(search.toLowerCase()))
  ), [rows, search])

  const setField = (name, value) => setForm(current => ({ ...current, [name]: value }))
  const openAdd = () => { setForm(emptyForm); setSelectedId(null); setMessage(''); setModal('add') }
  const openView = row => {
    setSelectedId(row.id)
    const { id, createdBy, createdAt, modifiedBy, modifiedAt, ...values } = row
    setForm({ ...emptyForm, ...values })
    setMessage('')
    setModal('view')
  }
  const closeModal = () => { setModal(''); setSelectedId(null); setMessage('') }
  const openEdit = () => { setModal('edit'); setMessage('') }
  const save = () => {
    if (!form.category || !form.disability || !form.classification || !form.problemHead.trim() || !form.problem.trim() || !form.goal.trim() || !form.treatment.trim()) {
      setMessage('Please complete the required fields.')
      return
    }
    const stamp = new Date().toLocaleString('en-IN')
    if (modal === 'add') {
      const next = `MC${String(rows.length + 1).padStart(3, '0')}`
      setRows(current => [...current, { ...form, id: next, createdBy: 'Admin User', createdAt: stamp, modifiedBy: 'Admin User', modifiedAt: stamp }])
      closeModal()
    } else if (modal === 'edit' && selected) {
      setRows(current => current.map(row => row.id === selected.id ? { ...row, ...form, modifiedBy: 'Admin User', modifiedAt: stamp } : row))
      setModal('view')
      setMessage('')
    }
  }
  const removeRow = id => setRows(current => current.filter(row => row.id !== id))

  return (
    <div className="card">
      <div className="card-head">
        <span>Medical Chart Master</span>
        <div className="acts">
          <button className="sq-btn" title="Add" onClick={openAdd}>+</button>
          <button className="sq-btn" title="Refresh" onClick={() => setSearch('')}>⟳</button>
        </div>
      </div>
      <div className="card-body">
        <div className="mc-table-tools">
          <label>Search <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search" /></label>
        </div>
        <div className="mc-table-wrap">
          <table className="mc-table">
            <thead><tr>{['ID', 'Category', 'Disability', 'Classification', 'Problem Head', 'Problem', 'Goal', 'Treatment', 'Quadrant', 'Order', 'Scale', 'URL', 'GMFM', 'OT', 'Created Date', 'Actions'].map(label => <th key={label}>{label}</th>)}</tr></thead>
            <tbody>
              {visibleRows.length === 0 ? <tr><td colSpan="16" className="mc-empty">No matching records found</td></tr> : visibleRows.map(row => (
                <tr key={row.id}>
                  <td><button className="mc-id" onClick={() => openView(row)}>{row.id}</button></td>
                  <td>{row.category}</td><td>{row.disability}</td><td>{row.classification}</td><td>{row.problemHead}</td><td>{row.problem}</td><td>{row.goal}</td><td>{row.treatment}</td><td>{row.quadrant}</td><td>{row.order}</td><td>{row.scale}</td><td>{row.url}</td><td>{row.gmfm ? '✓' : ''}</td><td>{row.ot ? '✓' : ''}</td><td>{row.createdAt}</td>
                  <td><button className="mc-delete" title="Delete" onClick={() => removeRow(row.id)}>▤</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mc-table-foot">Showing {visibleRows.length ? 1 : 0} to {visibleRows.length} of {visibleRows.length} entries</div>
      </div>

      {modal && <div className="block-modal-overlay mc-overlay" onMouseDown={event => { if (event.target === event.currentTarget) closeModal() }}>
        <section className="mc-modal" role="dialog" aria-modal="true" aria-label="Medical Chart Master">
          <header className="block-modal-header"><strong>Medical Chart Master</strong><button className="block-modal-x" onClick={closeModal}>×</button></header>
          <div className="mc-modal-body">
            <div className="mc-field"><label>CATEGORY</label><select value={form.category} disabled={readOnly} onChange={event => setField('category', event.target.value)}><option value="">Choose your option</option><option>Below 6 years</option><option>Above 6 years</option></select></div>
            <div className="mc-field"><label>DISABILITY</label><select value={form.disability} disabled={readOnly} onChange={event => setField('disability', event.target.value)}><option value="">Choose your option</option>{disabilityOptions.map(option => <option key={option}>{option}</option>)}</select></div>
            <div className="mc-field"><label>CLASSIFICATION</label><select value={form.classification} disabled={readOnly} onChange={event => setField('classification', event.target.value)}><option value="">Choose your option</option>{classificationOptions.map(option => <option key={option}>{option}</option>)}</select></div>
            {[
              ['problemHead', 'PROBLEM HEAD'], ['problem', 'PROBLEM'], ['goal', 'GOAL'], ['treatment', 'TREATMENT'],
              ['quadrant', 'QUADRANT'], ['order', 'ORDER'], ['scale', 'SCALE'], ['url', 'URL'],
            ].map(([name, label]) => <div className="mc-field" key={name}><label>{label}</label><input value={form[name]} readOnly={readOnly} onChange={event => setField(name, event.target.value)} /></div>)}
            <div className="mc-checks"><label><input type="checkbox" checked={form.gmfm} disabled={readOnly} onChange={event => setField('gmfm', event.target.checked)} /> GMFM</label><label><input type="checkbox" checked={form.ot} disabled={readOnly} onChange={event => setField('ot', event.target.checked)} /> OT</label></div>
            {modal !== 'add' && <>
              <div className="mc-system"><span>●</span> System Information</div>
              <div className="mc-info-grid"><div className="mc-field"><label>CREATED BY</label><input readOnly value={`${selected?.createdBy || ''}  ${selected?.createdAt || ''}`} /></div><div className="mc-field"><label>MODIFIED BY</label><input readOnly value={`${selected?.modifiedBy || ''}  ${selected?.modifiedAt || ''}`} /></div></div>
            </>}
            {message && <div className="mc-error">{message}</div>}
          </div>
          <footer className="block-modal-footer"><button className="block-btn block-btn-close" onClick={closeModal}>Close</button>{readOnly ? <button className="block-btn block-btn-edit" onClick={openEdit}>Edit</button> : <button className="panchayat-save-btn" onClick={save}>Save</button>}</footer>
        </section>
      </div>}
    </div>
  )
}