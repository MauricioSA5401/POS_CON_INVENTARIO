import React from 'react';
import { LayoutDashboard, ShoppingCart, PackageSearch } from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView }) => {
  const menuItems = [
    { id: 'Dashboard', icon: LayoutDashboard },
    { id: 'Punto de Venta', icon: ShoppingCart },
    { id: 'Inventario', icon: PackageSearch }
  ];

  return (
    <div style={{
      width: '260px',
      backgroundColor: 'var(--bg-card)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem',
      zIndex: 10
    }}>
      <div style={{ marginBottom: '3rem', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)' }}>
          <ShoppingCart size={24} color="white" />
        </div>
        <h2 style={{ fontSize: '1.5rem', margin: 0 }} className="text-gradient">NeoPOS</h2>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.875rem 1rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
                fontWeight: isActive ? '600' : '400',
                border: '1px solid',
                borderColor: isActive ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                width: '100%',
                textAlign: 'left',
                transition: 'all 0.2s ease-in-out'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <Icon size={20} />
              {item.id}
            </button>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(255, 255, 255, 0.03)' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sistema Administrativo</p>
        <p style={{ fontSize: '0.875rem', fontWeight: '500', marginTop: '0.25rem' }}>Versión 1.0</p>
      </div>
    </div>
  );
};

export default Sidebar;
