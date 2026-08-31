import { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from '../api'

function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [registered, setRegistered] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await apiRequest('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      setRegistered(true)
    } catch (err) {
      setError(err.message)
    }
  }

  if (registered) {
    return (
      <div className="auth-form">
        <h1>Проверьте почту</h1>
        <p>
          Мы отправили письмо на <strong>{email}</strong>.
          Перейдите по ссылке в письме, чтобы подтвердить аккаунт.
        </p>
        <p><Link to="/login">Перейти ко входу</Link></p>
      </div>
    )
  }

  return (
    <div className="auth-form">
      <h1>Регистрация</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Зарегистрироваться</button>
      </form>

      {error && <p className="error">{error}</p>}

      <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
    </div>
  )
}

export default Register