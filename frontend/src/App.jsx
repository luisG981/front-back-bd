import { useState } from 'react'
import Login from './components/Login.jsx'
import Welcome from './components/Welcome.jsx'

export default function App() {
  const [user, setUser] = useState(null)
  return (
    <div className="app-container">
      {user
        ? <Welcome user={user} onLogout={() => setUser(null)} />
        : <Login onLoginSuccess={setUser} />}
    </div>
  )
}
