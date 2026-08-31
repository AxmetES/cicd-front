/* eslint-disable react/prop-types */
import { useState } from 'react'

const emptyItem = { name: '', url: '', description: '' }

function ProjectsSection({ items, disabled, onFieldChange, onAdd, onSave, onDelete }) {
  const [newItem, setNewItem] = useState(emptyItem)
  const [addError, setAddError] = useState('')
  const [rowStatus, setRowStatus] = useState({})

  function updateNewField(field, value) {
    setNewItem((prev) => ({ ...prev, [field]: value }))
  }

  async function handleAdd(e) {
    e.preventDefault()
    setAddError('')
    try {
      await onAdd(newItem)
      setNewItem(emptyItem)
    } catch (err) {
      setAddError(err.message)
    }
  }

  async function handleSave(id) {
    try {
      await onSave(id)
      setRowStatus((prev) => ({ ...prev, [id]: { type: 'success', message: 'Сохранено' } }))
    } catch (err) {
      setRowStatus((prev) => ({ ...prev, [id]: { type: 'error', message: err.message } }))
    }
  }

  async function handleDelete(id) {
    try {
      await onDelete(id)
    } catch (err) {
      setRowStatus((prev) => ({ ...prev, [id]: { type: 'error', message: err.message } }))
    }
  }

  return (
    <section className="card">
      <h2>Проекты</h2>
      {disabled ? (
        <p className="hint">Сначала сохраните основную информацию.</p>
      ) : (
        <>
          <div className="entry-list">
            {items.map((item) => (
              <div className="entry-card" key={item.id}>
                <input
                  placeholder="Название"
                  value={item.name}
                  onChange={(e) => onFieldChange(item.id, 'name', e.target.value)}
                />
                <input
                  placeholder="Ссылка"
                  value={item.url}
                  onChange={(e) => onFieldChange(item.id, 'url', e.target.value)}
                />
                <textarea
                  placeholder="Описание"
                  value={item.description}
                  onChange={(e) => onFieldChange(item.id, 'description', e.target.value)}
                />
                <div className="entry-actions">
                  <button type="button" onClick={() => handleSave(item.id)}>
                    Сохранить
                  </button>
                  <button type="button" className="btn-danger" onClick={() => handleDelete(item.id)}>
                    Удалить
                  </button>
                </div>
                {rowStatus[item.id]?.type === 'success' && (
                  <div className="form-success">{rowStatus[item.id].message}</div>
                )}
                {rowStatus[item.id]?.type === 'error' && (
                  <div className="form-error">{rowStatus[item.id].message}</div>
                )}
              </div>
            ))}
          </div>

          <form className="entry-card entry-add-form" onSubmit={handleAdd}>
            <input
              placeholder="Название"
              value={newItem.name}
              onChange={(e) => updateNewField('name', e.target.value)}
              required
            />
            <input
              placeholder="Ссылка"
              value={newItem.url}
              onChange={(e) => updateNewField('url', e.target.value)}
            />
            <textarea
              placeholder="Описание"
              value={newItem.description}
              onChange={(e) => updateNewField('description', e.target.value)}
            />
            <button type="submit">Добавить</button>
            {addError && <div className="form-error">{addError}</div>}
          </form>
        </>
      )}
    </section>
  )
}

export default ProjectsSection
