import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiRequest } from '../api'
import ProfileSection from '../components/admin/ProfileSection'
import ExperienceSection from '../components/admin/ExperienceSection'
import EducationSection from '../components/admin/EducationSection'
import ProjectsSection from '../components/admin/ProjectsSection'
import '../Admin.css'

const emptyProfile = {
  slug: '',
  full_name: '',
  role: '',
  description: '',
  location: '',
  photo_url: '',
}

function createListApi(basePath, items, setItems) {
  return {
    onFieldChange(id, field, value) {
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)))
    },
    async onAdd(fields) {
      const created = await apiRequest(basePath, { method: 'POST', body: JSON.stringify(fields) })
      setItems((prev) => [...prev, created])
      return created
    },
    async onSave(id) {
      const item = items.find((i) => i.id === id)
      const fields = { ...item }
      delete fields.id
      const updated = await apiRequest(`${basePath}/${id}`, { method: 'PUT', body: JSON.stringify(fields) })
      setItems((prev) => prev.map((i) => (i.id === id ? updated : i)))
      return updated
    },
    async onDelete(id) {
      await apiRequest(`${basePath}/${id}`, { method: 'DELETE' })
      setItems((prev) => prev.filter((i) => i.id !== id))
    },
  }
}

function Admin() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [resumeExists, setResumeExists] = useState(false)
  const [profile, setProfile] = useState(emptyProfile)
  const [experience, setExperience] = useState([])
  const [education, setEducation] = useState([])
  const [projects, setProjects] = useState([])

  useEffect(() => {
    async function load() {
      try {
        const data = await apiRequest('/api/resume/me')
        setProfile({
          slug: data.slug || '',
          full_name: data.full_name || '',
          role: data.role || '',
          description: data.description || '',
          location: data.location || '',
          photo_url: data.photo_url || '',
        })
        setExperience(data.experience || [])
        setEducation(data.education || [])
        setProjects(data.projects || [])
        setResumeExists(true)
      } catch (err) {
              if (err.status === 404) {
                setResumeExists(false)
              } else if (err.status === 401) {
                localStorage.removeItem('token')
                navigate('/login')
                return
              } else {
                setLoadError(err.message)
              }
            } finally {
              setLoading(false)
            }
    }
    load()
  }, [])

  function handleLogout() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  function handleProfileFieldChange(field, value) {
    setProfile((prev) => ({ ...prev, [field]: value }))
  }

  async function handleProfileSave() {
    const fields = { ...profile }
    delete fields.photo_url
    await apiRequest('/api/resume/me', { method: 'PUT', body: JSON.stringify(fields) })
    setResumeExists(true)
  }

  async function handlePhotoUpload(file) {
    const formData = new FormData()
    formData.append('file', file)
    const data = await apiRequest('/api/resume/me/photo', { method: 'POST', body: formData })
    setProfile((prev) => ({ ...prev, photo_url: data.photo_url }))
  }

  const experienceApi = createListApi('/api/resume/me/experience', experience, setExperience)
  const educationApi = createListApi('/api/resume/me/education', education, setEducation)
  const projectsApi = createListApi('/api/resume/me/projects', projects, setProjects)

  if (loading) {
    return <div className="admin-page">Загрузка...</div>
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1>Админка</h1>
        <button type="button" onClick={handleLogout}>
          Выйти
        </button>
      </header>

      {loadError && <div className="form-error">{loadError}</div>}

      <ProfileSection
        profile={profile}
        resumeExists={resumeExists}
        onFieldChange={handleProfileFieldChange}
        onSave={handleProfileSave}
        onPhotoUpload={handlePhotoUpload}
      />

      <ExperienceSection items={experience} disabled={!resumeExists} {...experienceApi} />

      <EducationSection items={education} disabled={!resumeExists} {...educationApi} />

      <ProjectsSection items={projects} disabled={!resumeExists} {...projectsApi} />
    </div>
  )
}

export default Admin
