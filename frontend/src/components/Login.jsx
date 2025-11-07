import { useState } from 'react'
import { Card } from 'primereact/card'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'
import { Button } from 'primereact/button'
import { Message } from 'primereact/message'

export default function Login({ onLoginSuccess }) {
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!correo || !password) {
      setError('Ingresa correo y contraseña')
      return
    }
    setLoading(true)
    try {
     const res = await fetch(`${API_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correo, contrasena: password })
        
      })
      const data = await res.json()
      if (!data.ok) { setError(data.msg || 'No autorizado'); return }
      onLoginSuccess(data.user)
    } catch (err) {
      console.error(err)
      setError('Error de conexión con el servidor')
    } finally {
      setLoading(false)
    }
  }

  const footer = (
    <div className="flex justify-content-end gap-2">
      <Button type="submit" label={loading ? 'Accediendo…' : 'Entrar'}
        icon={loading ? 'pi pi-spin pi-spinner' : 'pi pi-sign-in'} disabled={loading} />
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <form onSubmit={submit} style={{ width: '100%', maxWidth: '420px' }}>
        <Card title="Iniciar sesión" className="p-3" footer={footer}>
          <div className="flex flex-column gap-3">
            {error && <Message severity="error" text={error} />}

            <span className="p-float-label">
              <InputText id="correo" value={correo} onChange={(e) => setCorreo(e.target.value)} className="w-full" />
              <label htmlFor="correo">Correo</label>
            </span>

            <span className="p-float-label">
              <Password id="password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
                toggleMask feedback={false}
                inputClassName="w-full"
              />
              <label htmlFor="password">Contraseña</label>
            </span>
          </div>
        </Card>
      </form>
    </div>
  )
}
