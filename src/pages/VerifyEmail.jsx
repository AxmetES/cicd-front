import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { apiRequest } from '../api'

function VerifyEmail() {
  const { token } = useParams()
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    apiRequest(`/api/auth/verify/${token}`)
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'))
  }, [token])

  return (
    <div className="auth-form">
      {status === 'loading' && <p>Подтверждаем почту...</p>}
      {status === 'success' && (
        <>
          <h1>Почта подтверждена!</h1>
          <p><Link to="/login">Перейти ко входу</Link></p>
        </>
      )}
      {status === 'error' && (
        <>
          <h1>Ссылка недействительна</h1>
          <p>Возможно, она уже была использована.</p>
        </>
      )}
    </div>
  )
}

export default VerifyEmail