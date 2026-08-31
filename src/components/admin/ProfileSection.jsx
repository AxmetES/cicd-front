/* eslint-disable react/prop-types */
import { useState } from 'react'

function ProfileSection({ profile, resumeExists, onFieldChange, onSave, onPhotoUpload }) {
  const [status, setStatus] = useState(null)
  const [photoStatus, setPhotoStatus] = useState(null)
  const [uploading, setUploading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus(null)
    try {
      await onSave()
      setStatus({ type: 'success', message: 'Сохранено' })
    } catch (err) {
      setStatus({ type: 'error', message: err.message })
    }
  }

  async function handlePhotoChange(e) {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    setPhotoStatus(null)
    try {
      await onPhotoUpload(file)
      setPhotoStatus({ type: 'success', message: 'Фото обновлено' })
    } catch (err) {
      setPhotoStatus({ type: 'error', message: err.message })
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  return (
    <section className="card">
      <h2>Основная информация</h2>
      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="photo-block">
          {profile.photo_url ? (
            <img className="photo-preview" src={profile.photo_url} alt="Фото профиля" />
          ) : (
            <div className="photo-preview photo-placeholder">Нет фото</div>
          )}
          <input type="file" accept="image/*" onChange={handlePhotoChange} disabled={uploading} />
          {uploading && <div className="hint">Загрузка...</div>}
          {photoStatus?.type === 'success' && <div className="form-success">{photoStatus.message}</div>}
          {photoStatus?.type === 'error' && <div className="form-error">{photoStatus.message}</div>}
        </div>

        <div className="profile-fields">
          <label>
            Имя
            <input
              value={profile.full_name}
              onChange={(e) => onFieldChange('full_name', e.target.value)}
              required
            />
          </label>
          <label>
            Роль
            <input
              value={profile.role}
              onChange={(e) => onFieldChange('role', e.target.value)}
              required
            />
          </label>
          <label>
            Описание
            <textarea
              value={profile.description}
              onChange={(e) => onFieldChange('description', e.target.value)}
            />
          </label>
          <label>
            Локация
            <input
              value={profile.location}
              onChange={(e) => onFieldChange('location', e.target.value)}
            />
          </label>
          <label>
            Slug
            <input
              value={profile.slug}
              onChange={(e) => onFieldChange('slug', e.target.value)}
              required
            />
          </label>
          <button type="submit">Сохранить</button>
          {status?.type === 'success' && <div className="form-success">{status.message}</div>}
          {status?.type === 'error' && <div className="form-error">{status.message}</div>}
        </div>
      </form>

      {resumeExists && profile.slug && (
        <a className="public-link" href={`/r/${profile.slug}`} target="_blank" rel="noreferrer">
          Посмотреть публичную страницу →
        </a>
      )}
    </section>
  )
}

export default ProfileSection
