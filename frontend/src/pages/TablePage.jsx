
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import DataTable from '../components/common/DataTable.jsx'
import { TABLES } from '../utils/tableConfig.js'
import '../styles/block-modal.css'

export default function TablePage({ configKey }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const key = configKey || pathname.replace(/^\//, '')
  const cfg = TABLES[key]

  const isBlockMaster = key === 'master/block'
  const isServiceUser = key === 'service-user'
  const isPanchayatMaster = key === 'master/panchayat'
  const isVillageMaster = key === 'master/village'
  const isHierarchyMaster = key === 'master/hierarchy'
  const isListMaster = key === 'master/list'

  const [msg, setMsg] = useState('')
  const [rows, setRows] = useState(() =>
    cfg ? cfg.rows.map(row => [...row]) : []
  )
  const [modal, setModal] = useState('')
  const [selected, setSelected] = useState(null)

  const [blockName, setBlockName] = useState('')
  const [panchayatName, setPanchayatName] = useState('')
  const [selectedBlock, setSelectedBlock] = useState('')
  const [blockSearch, setBlockSearch] = useState('')
  const [showBlockOptions, setShowBlockOptions] = useState(false)

  const [villageName, setVillageName] = useState('')
  const [villageBlock, setVillageBlock] = useState('')
  const [villagePanchayat, setVillagePanchayat] = useState('')
  const [villageDropdown, setVillageDropdown] = useState('')
  const [villageSearch, setVillageSearch] = useState('')

  const [hierarchyActivity, setHierarchyActivity] = useState('')
  const [hierarchySubActivity, setHierarchySubActivity] = useState('')
  const [hierarchyObjective, setHierarchyObjective] = useState('')
  const [hierarchyGroup, setHierarchyGroup] = useState('')
  const [hierarchySection, setHierarchySection] = useState('')
  const [hierarchyMainArea, setHierarchyMainArea] = useState('')

  const [listName, setListName] = useState('')
  const [listGroup, setListGroup] = useState('')
  const [listValue, setListValue] = useState('')

  if (!cfg) {
    return <div className="card"><div className="placeholder">Page not found</div></div>
  }

  const now = () => new Date().toLocaleString('en-IN')

  const blockRows = TABLES['master/block']?.rows || []

  const filteredBlocks = blockRows.filter(row =>
    String(row[1]).toLowerCase().includes(blockSearch.toLowerCase())
  )

  const panchayatRows = TABLES['master/panchayat']?.rows || []
  const villageBlocks = blockRows.map(row => row[1]).filter(Boolean)
  const villagePanchayats = panchayatRows
    .filter(row => !villageBlock || row[2] === villageBlock)
    .map(row => row[1]).filter(Boolean)
  const filteredVillageOptions = (villageDropdown === 'block' ? villageBlocks : villagePanchayats)
    .filter(value => String(value).toLowerCase().includes(villageSearch.toLowerCase()))

  // BLOCK MASTER

  const openAddBlock = () => {
    setBlockName('')
    setSelected(null)
    setMsg('')
    setModal('add')
  }

  const openViewBlock = (row) => {
    setSelected(row)
    setBlockName(row[1])
    setMsg('')
    setModal('view')
  }

  const openEditBlock = () => {
    setBlockName(selected[1])
    setModal('edit')
  }

  const saveBlock = () => {
    const name = blockName.trim()

    if (!name) {
      setMsg('Please enter block name.')
      return
    }

    if (modal === 'add') {
      const nextId = Math.max(
        0,
        ...rows.map(row => Number(String(row[0]).replace('BL', '')) || 0)
      ) + 1

      const newRow = [
        `BL${nextId}`,
        name,
        'Admin User',
        now(),
        '',
        ''
      ]

      setRows(prev => [...prev, newRow])
      closeModal()
      return
    }

    if (modal === 'edit' && selected) {
      const updated = [...selected]
      updated[1] = name
      updated[4] = 'Admin User'
      updated[5] = now()

      setRows(prev =>
        prev.map(row => row[0] === updated[0] ? updated : row)
      )

      setSelected(updated)
      setModal('view')
      setMsg('')
    }
  }

  // PANCHAYAT MASTER

  const openAddPanchayat = () => {
    setPanchayatName('')
    setSelectedBlock('')
    setBlockSearch('')
    setShowBlockOptions(false)
    setMsg('')
    setModal('panchayat-add')
  }
  const openEditPanchayat = () => {
    if (!selected) return

    setPanchayatName(selected[1])
    setSelectedBlock(selected[2])
    setBlockSearch('')
    setShowBlockOptions(false)
    setMsg('')
    setModal('panchayat-edit')
  }

  const openViewPanchayat = (row) => {
    setSelected(row)
    setPanchayatName(row[1])
    setSelectedBlock(row[2])
    setBlockSearch('')
    setShowBlockOptions(false)
    setMsg('')
    setModal('panchayat-view')
  }

  const savePanchayat = () => {
    const name = panchayatName.trim()

    if (!name) {
      setMsg('Please enter Panchayat name.')
      return
    }

    if (!selectedBlock) {
      setMsg('Please select your block.')
      return
    }

    // Add a new Panchayat
    if (modal === 'panchayat-add') {
      const newRow = [
        `PHA${Date.now()}`,
        name,
        selectedBlock,
        now()
      ]

      setRows(prev => [...prev, newRow])
      closeModal()
      return
    }

    // Update the selected Panchayat
    if (modal === 'panchayat-edit' && selected) {
      const updatedRow = [...selected]
      updatedRow[1] = name
      updatedRow[2] = selectedBlock
      updatedRow[3] = now()

      setRows(prev =>
        prev.map(row => row[0] === updatedRow[0] ? updatedRow : row)
      )

      setSelected(updatedRow)
      setModal('panchayat-view')
      setMsg('')
      setShowBlockOptions(false)
    }
  }

  // HIERARCHY MASTER

  const setHierarchyFields = (row) => {
    setHierarchyActivity(row?.[1] || '')
    setHierarchyObjective(row?.[2] || '')
    setHierarchySubActivity(row?.[3] || '')
    setHierarchySection(row?.[4] || '')
    setHierarchyMainArea(row?.[5] || '')
    setHierarchyGroup(row?.[6] || '')
  }

  const openAddHierarchy = () => {
    setSelected(null)
    setHierarchyActivity('')
    setHierarchySubActivity('')
    setHierarchyObjective('')
    setHierarchyGroup('')
    setHierarchySection('')
    setHierarchyMainArea('')
    setMsg('')
    setModal('hierarchy-add')
  }

  const openViewHierarchy = (row) => {
    setSelected(row)
    setHierarchyFields(row)
    setMsg('')
    setModal('hierarchy-view')
  }

  const openEditHierarchy = () => {
    if (!selected) return
    setHierarchyFields(selected)
    setMsg('')
    setModal('hierarchy-edit')
  }

  const saveHierarchy = () => {
    const activity = hierarchyActivity.trim()
    const subActivity = hierarchySubActivity.trim()
    const objective = hierarchyObjective.trim()
    const group = hierarchyGroup.trim()
    const section = hierarchySection.trim()
    const mainArea = hierarchyMainArea.trim()

    if (!activity || !subActivity || !objective || !group || !section || !mainArea) {
      setMsg('Please fill all hierarchy fields.')
      return
    }

    if (modal === 'hierarchy-add') {
      const nextId = Math.max(
        0,
        ...rows.map(row => Number(String(row[0]).replace(/^H/i, '')) || 0)
      ) + 1

      const newRow = [
        `H${String(nextId).padStart(3, '0')}`,
        activity,
        objective,
        subActivity,
        section,
        mainArea,
        group,
        now()
      ]

      setRows(prev => [...prev, newRow])
      closeModal()
      return
    }

    if (modal === 'hierarchy-edit' && selected) {
      const updatedRow = [...selected]
      updatedRow[1] = activity
      updatedRow[2] = objective
      updatedRow[3] = subActivity
      updatedRow[4] = section
      updatedRow[5] = mainArea
      updatedRow[6] = group
      updatedRow[7] = now()

      setRows(prev => prev.map(row => row[0] === updatedRow[0] ? updatedRow : row))
      setSelected(updatedRow)
      setModal('hierarchy-view')
      setMsg('')
    }
  }

  // VILLAGE MASTER
  const openAddVillage = () => {
    setVillageName('')
    setVillageBlock('')
    setVillagePanchayat('')
    setVillageDropdown('')
    setVillageSearch('')
    setMsg('')
    setModal('village-add')
  }

  const openViewVillage = (row) => {
    setSelected(row)
    setVillageName(row[1] || '')
    setVillagePanchayat(row[2] || '')
    setVillageBlock(row[3] || '')
    setVillageDropdown('')
    setVillageSearch('')
    setMsg('')
    setModal('village-view')
  }

  const openEditVillage = () => {
    if (!selected) return
    setVillageName(selected[1] || '')
    setVillagePanchayat(selected[2] || '')
    setVillageBlock(selected[3] || '')
    setMsg('')
    setModal('village-edit')
  }

  const saveVillage = () => {
    const name = villageName.trim()
    if (!villageBlock) {
      setMsg('Please select your block.')
      return
    }
    if (!name) {
      setMsg('Please enter Village name.')
      return
    }

    if (modal === 'village-add') {
      const relatedPanchayat = panchayatRows.find(row => row[2] === villageBlock)?.[1] || ''
      const newRow = [`VLA${Date.now()}`, name, relatedPanchayat, villageBlock, now()]
      setRows(prev => [...prev, newRow])
      closeModal()
      return
    }

    if (modal === 'village-edit' && selected) {
      const updatedRow = [...selected]
      updatedRow[1] = name
      updatedRow[2] = villagePanchayat
      updatedRow[3] = villageBlock
      updatedRow[4] = now()
      setRows(prev => prev.map(row => row[0] === updatedRow[0] ? updatedRow : row))
      setSelected(updatedRow)
      setModal('village-view')
      setVillageDropdown('')
      setMsg('')
    }
  }

  // LIST MASTER
  const setListFields = (row) => {
    setListName(row?.[1] || '')
    setListGroup(row?.[2] || '')
    setListValue(row?.[3] || '')
  }

  const openAddList = () => {
    setSelected(null)
    setListName('')
    setListGroup('')
    setListValue('')
    setMsg('')
    setModal('list-add')
  }

  const openViewList = (row) => {
    setSelected(row)
    setListFields(row)
    setMsg('')
    setModal('list-view')
  }

  const openEditList = () => {
    if (!selected) return
    setListFields(selected)
    setMsg('')
    setModal('list-edit')
  }

  const saveList = () => {
    const name = listName.trim()
    const group = listGroup.trim()
    const value = listValue.trim()

    if (!name || !group || !value) {
      setMsg('Please fill all list fields.')
      return
    }

    if (modal === 'list-add') {
      const nextId = Math.max(
        0,
        ...rows.map(row => Number(String(row[0]).replace(/^\\D+/, '')) || 0)
      ) + 1
      const newRow = [`L${String(nextId).padStart(4, '0')}`, name, group, value, now()]
      setRows(prev => [...prev, newRow])
      closeModal()
      return
    }

    if (modal === 'list-edit' && selected) {
      const updatedRow = [...selected]
      updatedRow[1] = name
      updatedRow[2] = group
      updatedRow[3] = value
      updatedRow[4] = now()
      setRows(prev => prev.map(row => row[0] === updatedRow[0] ? updatedRow : row))
      setSelected(updatedRow)
      setModal('list-view')
      setMsg('')
    }
  }

  const closeModal = () => {
    setModal('')
    setSelected(null)
    setMsg('')
    setShowBlockOptions(false)
    setVillageDropdown('')
    setVillageSearch('')
    setHierarchyActivity('')
    setHierarchySubActivity('')
    setHierarchyObjective('')
    setHierarchyGroup('')
    setHierarchySection('')
    setHierarchyMainArea('')
    setListName('')
    setListGroup('')
    setListValue('')
  }

  const todo = (what) =>
    setMsg(`${what}: backend API for this screen is not connected yet.`)

  const refreshRows = () => {
    setMsg('')
    if (isBlockMaster || isPanchayatMaster || isVillageMaster || isHierarchyMaster || isListMaster) {
      setRows(cfg.rows.map(row => [...row]))
    }
  }

  return (
    <>
      <div className="card">
        <div className="card-head">
          <span>{cfg.title}</span>

          <div className="acts">
            {isBlockMaster ? (
              <button className="sq-btn" title="Add" onClick={openAddBlock}>+</button>
            ) : isPanchayatMaster ? (
              <button className="sq-btn" title="Add" onClick={openAddPanchayat}>+</button>
            ) : isVillageMaster ? (
              <button className="sq-btn" title="Add" onClick={openAddVillage}>+</button>
            ) : isHierarchyMaster ? (
              <button className="sq-btn" title="Add" onClick={openAddHierarchy}>+</button>
            ) : isListMaster ? (
              <button className="sq-btn" title="Add" onClick={openAddList}>+</button>
            ) : isServiceUser ? (
              <button className="sq-btn" title="Add" onClick={() => navigate('/service-user/create')}>+</button>
            ) : (
              cfg.buttons?.map(b => (
                <button
                  key={b}
                  className="btn"
                  style={{ background: '#1f6fb5' }}
                  onClick={() => todo(b)}
                >
                  {b}
                </button>
              ))
            )}

            <button className="sq-btn" title="Refresh" onClick={refreshRows}>
              ⟳
            </button>
          </div>
        </div>

        <div className="card-body">
          {msg && !modal && <div className="auth-notice info">{msg}</div>}

          <DataTable
            columns={cfg.columns}
            rows={(isBlockMaster || isPanchayatMaster || isVillageMaster || isHierarchyMaster || isListMaster) ? rows : cfg.rows}
            onIdClick={
              isBlockMaster
                ? openViewBlock
                : isPanchayatMaster
                  ? openViewPanchayat
                  : isVillageMaster
                    ? openViewVillage
                    : isHierarchyMaster
                      ? openViewHierarchy
                      : isListMaster
                        ? openViewList
                        : undefined
            }
          />
        </div>
      </div>

      {/* BLOCK MASTER MODAL */}

      {isBlockMaster && modal && (
        <div
          className="block-modal-overlay"
          onMouseDown={e => {
            if (e.target === e.currentTarget) closeModal()
          }}
        >
          <div className="block-modal">
            <div className="block-modal-header">
              <strong>Block Master</strong>
              <button className="block-modal-x" onClick={closeModal}>×</button>
            </div>

            <div className="block-modal-body">
              <div className="block-field">
                <label>BLOCK</label>
                <input
                  value={blockName}
                  onChange={e => setBlockName(e.target.value)}
                  readOnly={modal === 'view'}
                  autoFocus={modal !== 'view'}
                />
              </div>

              {modal !== 'add' && (
                <>
                  <div className="block-system-info">
                    <span className="block-info-icon">▪</span>
                    System Information
                  </div>

                  <div className="block-info-grid">
                    <div className="block-field">
                      <label>CREATED BY</label>
                      <input
                        value={`${selected?.[2] || ''}  ${selected?.[3] || ''}`}
                        readOnly
                      />
                    </div>

                    <div className="block-field">
                      <label>MODIFIED BY</label>
                      <input
                        value={selected?.[4]
                          ? `${selected[4]}  ${selected[5]}`
                          : ''}
                        readOnly
                      />
                    </div>
                  </div>
                </>
              )}

              {msg && <div className="block-validation">{msg}</div>}
            </div>

            <div className="block-modal-footer">
              <button className="block-btn block-btn-close" onClick={closeModal}>
                Close
              </button>

              {modal === 'view' ? (
                <button className="block-btn block-btn-edit" onClick={openEditBlock}>
                  Edit
                </button>
              ) : (
                <button className="block-btn block-btn-save" onClick={saveBlock}>
                  Save
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      
{/* PANCHAYAT MASTER MODAL */}

{isPanchayatMaster &&
  ['panchayat-add', 'panchayat-view', 'panchayat-edit'].includes(modal) && (
    <div
      className="block-modal-overlay"
      onMouseDown={e => {
        if (e.target === e.currentTarget) closeModal()
      }}
    >
      <div className="panchayat-modal">
        <div className="block-modal-header">
          <strong>Panchayat Master</strong>
          <button className="block-modal-x" onClick={closeModal}>×</button>
        </div>

        <div className="panchayat-modal-body">
          <div className="block-field">
            <label>PANCHAYAT</label>
            <input
              value={panchayatName}
              onChange={e => setPanchayatName(e.target.value)}
              readOnly={modal === 'panchayat-view'}
              autoFocus={modal !== 'panchayat-view'}
            />
          </div>

          <div className="block-field panchayat-block-field">
            <label>SELECT YOUR BLOCK</label>

            <div className="panchayat-select-wrap">
              <input
                placeholder="Search..."
                value={showBlockOptions ? blockSearch : selectedBlock}
                readOnly={modal === 'panchayat-view'}
                onFocus={() => {
                  if (modal !== 'panchayat-view') {
                    setBlockSearch('')
                    setShowBlockOptions(true)
                  }
                }}
                onChange={e => {
                  setBlockSearch(e.target.value)
                  setShowBlockOptions(true)
                }}
                onBlur={() => {
                  setTimeout(() => setShowBlockOptions(false), 150)
                }}
              />

              <span className="panchayat-select-arrow">⌄</span>

              {showBlockOptions && modal !== 'panchayat-view' && (
                <div className="panchayat-options">
                  {filteredBlocks.length > 0 ? (
                    filteredBlocks.map((row, index) => (
                      <button
                        type="button"
                        key={row[0] || index}
                        onMouseDown={e => e.preventDefault()}
                        onClick={() => {
                          setSelectedBlock(row[1])
                          setBlockSearch('')
                          setShowBlockOptions(false)
                        }}
                      >
                        {row[1]}
                      </button>
                    ))
                  ) : (
                    <div className="panchayat-no-options">
                      No blocks found
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {modal !== 'panchayat-add' && (
            <>
              <div className="block-system-info">
                <span className="block-info-icon">▪</span>
                System Information
              </div>

              <div className="block-info-grid">
                <div className="block-field">
                  <label>CREATED BY</label>
                  <input value="Admin User" readOnly />
                </div>

                <div className="block-field">
                  <label>MODIFIED BY</label>
                  <input value={selected?.[3] || ''} readOnly />
                </div>
              </div>
            </>
          )}

          {msg && <div className="block-validation">{msg}</div>}
        </div>

        <div className="block-modal-footer">
          <button
            className="block-btn block-btn-close"
            onClick={closeModal}
          >
            Close
          </button>

          {modal === 'panchayat-view' ? (
            <button
              className="block-btn block-btn-edit"
              onClick={openEditPanchayat}
            >
              Edit
            </button>
          ) : (
            <button
              className="panchayat-save-btn"
              onClick={savePanchayat}
            >
              Save
            </button>
          )}
        </div>
      </div>
    </div>
  )}

      {/* VILLAGE MASTER MODALS - matched to the supplied reference screenshots */}
      {isVillageMaster && ['village-add', 'village-view', 'village-edit'].includes(modal) && (
        <div className="block-modal-overlay" onMouseDown={e => {
          if (e.target === e.currentTarget) closeModal()
        }}>
          <div className="village-modal">
            <div className="block-modal-header">
              <strong>Village Master</strong>
              <button className="block-modal-x" onClick={closeModal}>×</button>
            </div>

            <div className="village-modal-body">
              <div className="block-field village-field">
                <label>SELECT YOUR BLOCK</label>
                <div className="panchayat-select-wrap">
                  <input
                    placeholder="Search..."
                    value={villageDropdown === 'block' ? villageSearch : villageBlock}
                    readOnly={modal === 'village-view'}
                    onFocus={() => {
                      if (modal !== 'village-view') {
                        setVillageSearch('')
                        setVillageDropdown('block')
                      }
                    }}
                    onChange={e => {
                      setVillageSearch(e.target.value)
                      setVillageDropdown('block')
                    }}
                    onBlur={() => setTimeout(() => {
                      if (villageDropdown === 'block') setVillageDropdown('')
                    }, 150)}
                  />
                  <span className="panchayat-select-arrow">⌄</span>
                  {villageDropdown === 'block' && modal !== 'village-view' && (
                    <div className="panchayat-options">
                      {filteredVillageOptions.map((value, index) => (
                        <button type="button" key={`${value}-${index}`} onMouseDown={e => e.preventDefault()}
                          onClick={() => {
                            setVillageBlock(value)
                            const firstPanchayat = panchayatRows.find(row => row[2] === value)?.[1] || ''
                            setVillagePanchayat(firstPanchayat)
                            setVillageSearch('')
                            setVillageDropdown('')
                          }}>{value}</button>
                      ))}
                      {filteredVillageOptions.length === 0 && <div className="panchayat-no-options">No blocks found</div>}
                    </div>
                  )}
                </div>
              </div>

              {modal !== 'village-add' && (
                <div className="block-field village-field">
                  <label>SELECT YOUR PANCHAYAT</label>
                  <div className="panchayat-select-wrap">
                    <input
                      value={villageDropdown === 'panchayat' ? villageSearch : villagePanchayat}
                      placeholder="Search..."
                      readOnly={modal === 'village-view'}
                      onFocus={() => {
                        if (modal !== 'village-view') {
                          setVillageSearch('')
                          setVillageDropdown('panchayat')
                        }
                      }}
                      onChange={e => {
                        setVillageSearch(e.target.value)
                        setVillageDropdown('panchayat')
                      }}
                      onBlur={() => setTimeout(() => {
                        if (villageDropdown === 'panchayat') setVillageDropdown('')
                      }, 150)}
                    />
                    <span className="panchayat-select-arrow">⌄</span>
                    {villageDropdown === 'panchayat' && modal !== 'village-view' && (
                      <div className="panchayat-options">
                        {filteredVillageOptions.map((value, index) => (
                          <button type="button" key={`${value}-${index}`} onMouseDown={e => e.preventDefault()}
                            onClick={() => {
                              setVillagePanchayat(value)
                              setVillageSearch('')
                              setVillageDropdown('')
                            }}>{value}</button>
                        ))}
                        {filteredVillageOptions.length === 0 && <div className="panchayat-no-options">No Panchayats found</div>}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="block-field village-field">
                <label>VILLAGE</label>
                <input value={villageName} onChange={e => setVillageName(e.target.value)}
                  readOnly={modal === 'village-view'} autoFocus={modal !== 'village-view'} />
              </div>

              {modal !== 'village-add' && (
                <>
                  <div className="block-system-info">
                    <span className="block-info-icon">▪</span>System Information
                  </div>
                  <div className="block-info-grid">
                    <div className="block-field">
                      <label>CREATED BY</label>
                      <input value="Admin User" readOnly />
                    </div>
                    <div className="block-field">
                      <label>MODIFIED BY</label>
                      <input value={selected?.[4] || ''} readOnly />
                    </div>
                  </div>
                </>
              )}
              {msg && <div className="block-validation">{msg}</div>}
            </div>

            <div className="block-modal-footer">
              <button className="block-btn block-btn-close" onClick={closeModal}>Close</button>
              {modal === 'village-view' ? (
                <button className="block-btn block-btn-edit" onClick={openEditVillage}>Edit</button>
              ) : (
                <button className="panchayat-save-btn" onClick={saveVillage}>Save</button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* HIERARCHY MASTER MODAL - matched to the supplied reference screenshots */}
      {isHierarchyMaster && ['hierarchy-add', 'hierarchy-view', 'hierarchy-edit'].includes(modal) && (
        <div className="block-modal-overlay" onMouseDown={e => {
          if (e.target === e.currentTarget) closeModal()
        }}>
          <div className="hierarchy-modal">
            <div className="block-modal-header">
              <strong>Hierarchy Master</strong>
              <button className="block-modal-x" onClick={closeModal}>×</button>
            </div>

            <div className="hierarchy-modal-body">
              <div className="block-field hierarchy-field">
                <label>ACTIVITY</label>
                <input value={hierarchyActivity}
                  onChange={e => setHierarchyActivity(e.target.value)}
                  readOnly={modal === 'hierarchy-view'} />
              </div>

              <div className="block-field hierarchy-field">
                <label>SUB ACTIVITY</label>
                <input value={hierarchySubActivity}
                  onChange={e => setHierarchySubActivity(e.target.value)}
                  readOnly={modal === 'hierarchy-view'} />
              </div>

              <div className="block-field hierarchy-field">
                <label>OBJECTIVE</label>
                <input value={hierarchyObjective}
                  onChange={e => setHierarchyObjective(e.target.value)}
                  readOnly={modal === 'hierarchy-view'} />
              </div>

              <div className="hierarchy-two-columns">
                <div className="block-field hierarchy-field">
                  <label>GROUP</label>
                  <input value={hierarchyGroup}
                    onChange={e => setHierarchyGroup(e.target.value)}
                    readOnly={modal === 'hierarchy-view'} />
                </div>
                <div className="block-field hierarchy-field">
                  <label>SECTION</label>
                  <input value={hierarchySection}
                    onChange={e => setHierarchySection(e.target.value)}
                    readOnly={modal === 'hierarchy-view'} />
                </div>
              </div>

              <div className="block-field hierarchy-field">
                <label>MAIN AREA</label>
                <input value={hierarchyMainArea}
                  onChange={e => setHierarchyMainArea(e.target.value)}
                  readOnly={modal === 'hierarchy-view'} />
              </div>

              {modal !== 'hierarchy-add' && (
                <>
                  <div className="block-system-info">
                    <span className="block-info-icon">▪</span>
                    System Information
                  </div>
                  <div className="block-info-grid">
                    <div className="block-field">
                      <label>CREATED BY</label>
                      <input value={selected?.[8] || 'Srinivas K'} readOnly />
                    </div>
                    <div className="block-field">
                      <label>MODIFIED BY</label>
                      <input value={`${selected?.[10] || 'Srinivas K'}  ${selected?.[7] || ''}`} readOnly />
                    </div>
                  </div>
                </>
              )}

              {msg && <div className="block-validation">{msg}</div>}
            </div>

            <div className="block-modal-footer">
              <button className="block-btn block-btn-close" onClick={closeModal}>Close</button>
              {modal === 'hierarchy-view' ? (
                <button className="block-btn block-btn-edit" onClick={openEditHierarchy}>Edit</button>
              ) : (
                <button className="panchayat-save-btn" onClick={saveHierarchy}>Save</button>
              )}
            </div>
          </div>
        </div>
      )}


      {/* LIST MASTER MODAL - matched to the supplied reference screenshots */}
      {isListMaster && ['list-add', 'list-view', 'list-edit'].includes(modal) && (
        <div className="block-modal-overlay" onMouseDown={e => {
          if (e.target === e.currentTarget) closeModal()
        }}>
          <div className="list-modal">
            <div className="block-modal-header">
              <strong>List Master</strong>
              <button className="block-modal-x" onClick={closeModal}>×</button>
            </div>

            <div className="list-modal-body">
              <div className="block-field list-field">
                <label>LIST NAME</label>
                <input value={listName} onChange={e => setListName(e.target.value)}
                  readOnly={modal === 'list-view'} />
              </div>

              <div className="block-field list-field">
                <label>LIST GROUP</label>
                <input value={listGroup} onChange={e => setListGroup(e.target.value)}
                  readOnly={modal === 'list-view'} />
              </div>

              <div className="block-field list-field">
                <label>LIST VALUE</label>
                <input value={listValue} onChange={e => setListValue(e.target.value)}
                  readOnly={modal === 'list-view'} />
              </div>

              {modal !== 'list-add' && (
                <>
                  <div className="block-system-info">
                    <span className="block-info-icon">▪</span>
                    System Information
                  </div>
                  <div className="block-info-grid">
                    <div className="block-field">
                      <label>CREATED BY</label>
                      <input value={`Srinivas K  ${selected?.[4] || ''}`} readOnly />
                    </div>
                    <div className="block-field">
                      <label>MODIFIED BY</label>
                      <input value={`Srinivas K  ${selected?.[4] || ''}`} readOnly />
                    </div>
                  </div>
                </>
              )}

              {msg && <div className="block-validation">{msg}</div>}
            </div>

            <div className="block-modal-footer">
              <button className="block-btn block-btn-close" onClick={closeModal}>Close</button>
              {modal === 'list-view' ? (
                <button className="block-btn block-btn-edit" onClick={openEditList}>Edit</button>
              ) : (
                <button className="panchayat-save-btn" onClick={saveList}>Save</button>
              )}
            </div>
          </div>
        </div>
      )}

</>
)
}