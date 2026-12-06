
import { useMemo, useState } from 'react'
import '../styles/question.css'

const formTypes = [
  'Physiotherapy Assessment',
  'Special Education Assessment',
  'Speech & Language Assessment',
  'Functional Assessment for Hearing',
  'Vision Assessment',
  'OT Assessment',
  'Autism assessment',
  'Parents Feedback',
  'COPM',
  'WeeFIM',
  'General Assessment',
  'UNICEF-WG Child Functioning Module(CFM)',
  'Environmental Assessment',
  'Weight Reduction Tracking Sheet',
  'Weight Reduction Assessment',
  'Sports Foundation Skill Assessment',
  'Specific Sports Assessment',
  'Test form',
  'Speech & Audiologist Assessment',
  'Vocational Assessment',
  'Behavioural Assessment',
  'Socio Economic Assessment',
  'Assistive Device Assessment',
]

const questionTypes = [
  'Single Select',
  'Multi Select',
  'Free Text',
  'Dropdown',
  'Marks',
  'Heading',
  'Result',
  'Table Header Top',
  'Table Row',
]

const emptyForm = {
  formType: '',
  questionHead: '',
  qhOrderNo: '',
  orderNo: '',
  questionType: '',
  question: '',
  dependencyFieldValue: '',
  dependencyFieldName: '',
  choices: '',
  createdBy: '',
  modifiedBy: '',
}

export default function QuestionPage() {
  const [rows, setRows] = useState([])
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState('')
  const [form, setForm] = useState(emptyForm)
  const [selectedId, setSelectedId] = useState(null)

  const filteredRows = useMemo(() => {
    const term = search.toLowerCase()
    return rows.filter(row =>
      Object.values(row).some(value =>
        String(value).toLowerCase().includes(term)
      )
    )
  }, [rows, search])

  const updateField = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const openAdd = () => {
    setForm(emptyForm)
    setSelectedId(null)
    setModal('add')
  }

  const openView = (row) => {
    setForm({ ...row })
    setSelectedId(row.id)
    setModal('view')
  }

  const openEdit = () => setModal('edit')

  const saveQuestion = () => {
    if (!form.formType || !form.questionHead || !form.questionType) {
      alert('Please fill Form Type, Question Head and Question Type.')
      return
    }

    if (modal === 'add') {
      const nextNumber = rows.reduce((max, row) => {
        const number = Number(row.id.replace('Q-', '')) || 0
        return Math.max(max, number)
      }, 0) + 1

      setRows(prev => [
        ...prev,
        {
          ...form,
          id: `Q-${nextNumber}`,
          createdBy: 'Current User',
          modifiedBy: 'Current User',
        },
      ])
    } else {
      setRows(prev =>
        prev.map(row =>
          row.id === selectedId
            ? { ...form, modifiedBy: 'Current User' }
            : row
        )
      )
    }

    setModal('')
  }

  const closeModal = () => setModal('')

  return (
    <div className="question-page">
      <div className="question-toolbar">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button className="question-add-btn" onClick={openAdd}>+</button>
      </div>

      <div className="question-table-wrap">
        <table className="question-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>FORM TYPE</th>
              <th>QUESTION HEAD</th>
              <th>QH ORDER NO</th>
              <th>ORDER NO</th>
              <th>QUESTION TYPE</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.length ? filteredRows.map(row => (
              <tr key={row.id}>
                <td>
                  <button className="question-link" onClick={() => openView(row)}>
                    {row.id}
                  </button>
                </td>
                <td>{row.formType}</td>
                <td>{row.questionHead}</td>
                <td>{row.qhOrderNo}</td>
                <td>{row.orderNo}</td>
                <td>{row.questionType}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="6" className="question-empty">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="question-overlay" onClick={closeModal}>
          <div
            className="question-modal"
            onClick={e => e.stopPropagation()}
          >
            <div className="question-modal-header">
              <h3>Question Master</h3>
              <button onClick={closeModal}>×</button>
            </div>

            <div className="question-modal-body">
              <div className="question-field">
                <label>FORM TYPE</label>
                <select
                  name="formType"
                  value={form.formType}
                  onChange={updateField}
                  disabled={modal === 'view'}
                >
                  <option value="">Choose your option</option>
                  {formTypes.map(item => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="question-field">
                <label>QUESTION HEAD</label>
                <input
                  name="questionHead"
                  value={form.questionHead}
                  onChange={updateField}
                  readOnly={modal === 'view'}
                />
              </div>

              <div className="question-field">
                <label>QH ORDER NO</label>
                <input
                  name="qhOrderNo"
                  value={form.qhOrderNo}
                  onChange={updateField}
                  readOnly={modal === 'view'}
                />
              </div>

              <div className="question-field">
                <label>ORDER NO</label>
                <input
                  name="orderNo"
                  value={form.orderNo}
                  onChange={updateField}
                  readOnly={modal === 'view'}
                />
              </div>

              <div className="question-field">
                <label>QUESTION TYPE</label>
                <select
                  name="questionType"
                  value={form.questionType}
                  onChange={updateField}
                  disabled={modal === 'view'}
                >
                  <option value="">Choose your option</option>
                  {questionTypes.map(item => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div className="question-field">
                <label>QUESTION</label>
                <input
                  name="question"
                  value={form.question}
                  onChange={updateField}
                  readOnly={modal === 'view'}
                />
              </div>

              <div className="question-field">
                <label>DEPENDENCY FIELD VALUE</label>
                <input
                  name="dependencyFieldValue"
                  value={form.dependencyFieldValue}
                  onChange={updateField}
                  readOnly={modal === 'view'}
                />
              </div>

              <div className="question-field">
                <label>DEPENDENCY FIELD NAME</label>
                <input
                  name="dependencyFieldName"
                  value={form.dependencyFieldName}
                  onChange={updateField}
                  readOnly={modal === 'view'}
                />
              </div>

              <div className="question-field">
                <label>CHOICES</label>
                <input
                  name="choices"
                  value={form.choices}
                  onChange={updateField}
                  readOnly={modal === 'view'}
                />
              </div>

              {modal !== 'add' && (
                <>
                  <div className="question-system">
                    <span>●</span> System Information
                  </div>

                  <div className="question-info-grid">
                    <div className="question-field">
                      <label>CREATED BY</label>
                      <input value={form.createdBy} readOnly />
                    </div>
                    <div className="question-field">
                      <label>MODIFIED BY</label>
                      <input value={form.modifiedBy} readOnly />
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="question-modal-footer">
              <button className="question-close-btn" onClick={closeModal}>
                Close
              </button>

              {modal === 'view' ? (
                <button className="question-edit-btn" onClick={openEdit}>
                  Edit
                </button>
              ) : (
                <button className="question-save-btn" onClick={saveQuestion}>
                  Save
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
