import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { apiRequest } from '../api'

function PublicResume() {
  const { slug } = useParams()
  const [status, setStatus] = useState('loading')
  const [resume, setResume] = useState(null)

  // useEffect(() => {
  //   let cancelled = false
  //
  //   async function load() {
  //     setStatus('loading')
  //     try {
  //       const data = await apiRequest(`/api/resume/public/${slug}`)
  //       if (cancelled) return
  //       setResume(data)
  //       setStatus('loaded')
  //     } catch (err) {
  //       if (cancelled) return
  //       setStatus(err.status === 404 ? 'not-found' : 'error')
  //     }
  //   }
  //
  //   load()
  //   return () => {
  //     cancelled = true
  //   }
  // }, [slug])
  useEffect(() => {
    setResume({
      full_name: "Yerkin Akhmetzhanov",
      role: "Python Backend Developer / AI Engineer (junior)",
      description: "Тестовое описание для проверки мобильной вёрстки резюме.",
      location: "Астана",
      photo_url: "https://via.placeholder.com/140",
      experience: [
        { id: 1, role: "Python Developer", company: "ООО Компания", period: "2023 — 2024", description: "Разработка backend-сервисов" }
      ],
      education: [
        { id: 1, title: "AI Engineering", place: "Outpeer.kz", period: "2025 — н.в.", description: "" }
      ],
      projects: [
        { id: 1, name: "cicd-demo", url: "https://github.com", description: "Учебный проект" }
      ]
    })
    setStatus('loaded')
  }, [])


  if (status === 'loading') {
    return <div className="page-message">Загрузка резюме...</div>
  }

  if (status === 'not-found') {
    return <div className="page-message">Резюме не найдено</div>
  }

  if (status === 'error') {
    return <div className="page-message">Не удалось загрузить резюме</div>
  }

  const { full_name, role, description, location, photo_url, experience, education, projects } = resume

  return (
    <div className="resume">
      <div className="header">
        {photo_url && <img className="photo" src={photo_url} alt={full_name} />}
        <div className="info">
          <h1>{full_name}</h1>
          <p className="role">{role}</p>
          {description && <p>{description}</p>}
          {location && <p>{location}</p>}
        </div>
      </div>

      {experience?.length > 0 && (
        <div className="section">
          <h2>Опыт работы</h2>
          {experience.map((item) => (
            <div className="entry" key={item.id}>
              <div className="entry-title">
                {item.role} — {item.company}
              </div>
              <div className="entry-period">{item.period}</div>
              {item.description && <p>{item.description}</p>}
            </div>
          ))}
        </div>
      )}

      {education?.length > 0 && (
        <div className="section">
          <h2>Образование</h2>
          {education.map((item) => (
            <div className="entry" key={item.id}>
              <div className="entry-title">
                {item.title} — {item.place}
              </div>
              <div className="entry-period">{item.period}</div>
              {item.description && <p>{item.description}</p>}
            </div>
          ))}
        </div>
      )}

      {projects?.length > 0 && (
        <div className="section">
          <h2>Проекты</h2>
          {projects.map((item) => (
            <div className="project" key={item.id}>
              {item.url ? (
                <a href={item.url} target="_blank" rel="noreferrer">
                  {item.name}
                </a>
              ) : (
                <span className="entry-title">{item.name}</span>
              )}
              {item.description && <p>{item.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PublicResume
