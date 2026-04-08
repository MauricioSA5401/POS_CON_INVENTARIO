import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

const Inventory = () => {
  const { products, deleteProduct } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.875rem', marginBottom: '0.5rem' }}>Inventario</h2>
          <p style={{ color: 'var(--text-muted)' }}>Gestiona tus productos, precios y existencias.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={18} />
          Nuevo Producto
        </button>
      </div>

      <div className="card glass">
        <div style={{ marginBottom: '1.5rem', position: 'relative', width: '300px' }}>
          <Search style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--text-muted)' }} size={18} />
          <input 
            type="text" 
            className="input" 
            placeholder="Buscar por nombre..." 
            style={{ paddingLeft: '2.5rem' }}
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '1rem', fontWeight: '500' }}>Producto</th>
                <th style={{ padding: '1rem', fontWeight: '500' }}>Categoría</th>
                <th style={{ padding: '1rem', fontWeight: '500' }}>Precio</th>
                <th style={{ padding: '1rem', fontWeight: '500' }}>Stock</th>
                <th style={{ padding: '1rem', fontWeight: '500', textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                    <span style={{ fontWeight: '500' }}>{product.name}</span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ background: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.875rem' }}>
                      {product.category}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--accent-primary)', fontWeight: '500' }}>
                    ${product.price.toFixed(2)}
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: product.stock > 10 ? 'var(--accent-success)' : 'var(--accent-warning)' }}></div>
                      {product.stock}
                    </div>
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <button className="btn-icon" style={{ color: 'var(--accent-secondary)' }} title="Editar">
                      <Edit2 size={18} />
                    </button>
                    <button className="btn-icon" style={{ color: 'var(--accent-danger)', marginLeft: '0.5rem' }} onClick={() => deleteProduct(product.id)} title="Eliminar">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No se encontraron productos.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
