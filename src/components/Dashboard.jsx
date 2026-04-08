import React from 'react';
import { useStore } from '../context/StoreContext';
import { DollarSign, Package, TrendingUp, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const { products, salesRecord } = useStore();

  const totalSales = salesRecord.reduce((sum, sale) => sum + sale.total, 0);
  const lowStockProducts = products.filter(p => p.stock <= 5);
  const totalProducts = products.length;

  const stats = [
    { label: 'Ventas Totales', value: `$${totalSales.toFixed(2)}`, icon: DollarSign, color: 'var(--accent-success)' },
    { label: 'Productos en Catálogo', value: totalProducts, icon: Package, color: 'var(--accent-secondary)' },
    { label: 'Transacciones', value: salesRecord.length, icon: TrendingUp, color: 'var(--accent-primary)' },
    { label: 'Alertas de Stock', value: lowStockProducts.length, icon: AlertTriangle, color: 'var(--accent-warning)' },
  ];

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <h2 style={{ fontSize: '1.875rem', marginBottom: '2rem' }}>Dashboard General</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="card glass" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${stat.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color }}>
                <Icon size={24} />
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>{stat.label}</p>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stat.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="card glass">
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>Ventas Recientes</h3>
          {salesRecord.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Aún no hay ventas registradas.</p>
          ) : (
            <ul style={{ listStyle: 'none' }}>
              {salesRecord.slice(0, 5).map(sale => (
                <li key={sale.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div>
                    <p style={{ fontWeight: '500' }}>Orden #{sale.id.toString().slice(-4)}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(sale.date).toLocaleString()}</p>
                  </div>
                  <div style={{ fontWeight: 'bold', color: 'var(--accent-primary)' }}>
                    ${sale.total.toFixed(2)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card glass">
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>Stock Bajo</h3>
          {lowStockProducts.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>El inventario está en niveles óptimos.</p>
          ) : (
            <ul style={{ listStyle: 'none' }}>
              {lowStockProducts.map(product => (
                <li key={product.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={product.image} alt={product.name} style={{ width: '32px', height: '32px', borderRadius: '6px', objectFit: 'cover' }} />
                    <p style={{ fontWeight: '500', fontSize: '0.875rem' }}>{product.name}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-danger)' }}>
                    <AlertTriangle size={16} />
                    <span style={{ fontWeight: 'bold' }}>{product.stock} rest.</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
