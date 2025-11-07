import { Card } from 'primereact/card'
import { Button } from 'primereact/button'

export default function Welcome({ user, onLogout }) {
  const header = (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%' }}>
      <i className="pi pi-user" style={{ fontSize: '1.5rem' }}></i>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>¡Bienvenido!</div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #6c757d)' }}>{user.correo}</div>
      </div>
    </div>
  )
  const footer = (
    <div className="flex justify-content-end">
      <Button label="Salir" icon="pi pi-sign-out" onClick={onLogout} severity="secondary" />
    </div>
  )

  return (
    // contenedor que centra todo en la pantalla
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <Card header={header} footer={footer} style={{ width: '100%', maxWidth: '520px' }}>
        <div style={{ textAlign: 'center' }}>
          <p>Hola, <strong>{user.nombre} </strong> que es lo que deseas hacer? </p>

          {/* Botones centrales: Agregar, Editar, Eliminar */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1rem' }}>
            <Button label="Agregar" icon="pi pi-plus" severity="success" onClick={() => console.log('Agregar clicked')} />
            <Button label="Editar" icon="pi pi-pencil" severity="warning" onClick={() => console.log('Editar clicked')} />
            <Button label="Eliminar" icon="pi pi-trash" severity="danger" onClick={() => console.log('Eliminar clicked')} />
          </div>
        </div>
      </Card>
    </div>
  )
}
