import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Search, Plus, Minus, Trash2, CreditCard, ShoppingCart } from 'lucide-react';
import { categories } from '../data/mockData';

const POS = () => {
  const { products, processSale } = useStore();
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    if (product.stock <= 0) return;
    
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        if (existing.cartQuantity >= product.stock) return prev;
        return prev.map(item => 
          item.id === product.id ? { ...item, cartQuantity: item.cartQuantity + 1 } : item
        );
      }
      return [...prev, { ...product, cartQuantity: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQ = item.cartQuantity + delta;
        if (newQ > 0 && newQ <= item.stock) return { ...item, cartQuantity: newQ };
        return item;
      }
      return item;
    }));
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

  const total = cart.reduce((sum, item) => sum + (item.price * item.cartQuantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    processSale(cart, total);
    setCart([]);
    alert('¡Venta completada con éxito!');
  };

  return (
    <div style={{ display: 'flex', height: '100%', padding: '1.5rem', gap: '1.5rem' }}>
      
      {/* Left side: Products catalog */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Punto de Venta</h2>
            <p style={{ color: 'var(--text-muted)' }}>Agrega productos al carrito para procesar una venta</p>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ position: 'relative' }}>
              <Search style={{ position: 'absolute', left: '10px', top: '10px', color: 'var(--text-muted)' }} size={18} />
              <input 
                type="text" 
                className="input" 
                placeholder="Buscar producto..." 
                style={{ paddingLeft: '2.5rem', width: '250px' }}
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              className="input" 
              style={{ width: '150px' }}
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
          gap: '1.5rem',
          overflowY: 'auto',
          paddingBottom: '1rem',
          paddingRight: '0.5rem'
        }}>
          {filteredProducts.map(product => {
            const isOutOfStock = product.stock <= 0;
            return (
              <div 
                key={product.id} 
                className="card glass"
                style={{ 
                  padding: 0, 
                  overflow: 'hidden', 
                  cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                  opacity: isOutOfStock ? 0.5 : 1,
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}
                onClick={() => !isOutOfStock && addToCart(product)}
                onMouseEnter={e => { 
                  if (!isOutOfStock) {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 10px 20px -5px rgba(0,0,0,0.5)';
                  }
                }}
                onMouseLeave={e => { 
                  if (!isOutOfStock) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                  }
                }}
              >
                <div style={{ height: '140px', overflow: 'hidden' }}>
                  <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '1rem' }}>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>${product.price.toFixed(2)}</span>
                    <span style={{ fontSize: '0.75rem', color: isOutOfStock ? 'var(--accent-danger)' : 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                      {product.stock} disp.
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right side: Cart */}
      <div className="card glass" style={{ width: '350px', display: 'flex', flexDirection: 'column', height: '100%' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>Carrito de Compra</h3>
        
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cart.length === 0 ? (
            <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-muted)' }}>
              <ShoppingCart size={48} style={{ margin: '0 auto 1rem', opacity: 0.2 }} />
              <p>El carrito está vacío</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: '500', fontSize: '0.875rem' }}>{item.name}</p>
                  <p style={{ color: 'var(--accent-primary)', fontSize: '0.875rem' }}>${(item.price * item.cartQuantity).toFixed(2)}</p>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.25rem', borderRadius: 'var(--radius-md)' }}>
                  <button className="btn-icon" onClick={() => updateQuantity(item.id, -1)} style={{ padding: '0.25rem' }}>
                    <Minus size={14} />
                  </button>
                  <span style={{ width: '20px', textAlign: 'center', fontSize: '0.875rem' }}>{item.cartQuantity}</span>
                  <button className="btn-icon" onClick={() => updateQuantity(item.id, 1)} style={{ padding: '0.25rem' }}>
                    <Plus size={14} />
                  </button>
                </div>
                
                <button className="btn-icon" onClick={() => removeFromCart(item.id)} style={{ color: 'var(--accent-danger)', marginLeft: '0.5rem' }}>
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', marginTop: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
            <span>Total:</span>
            <span className="text-gradient">${total.toFixed(2)}</span>
          </div>
          <button 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}
            disabled={cart.length === 0}
            onClick={handleCheckout}
          >
            <CreditCard size={20} />
            Procesar Venta
          </button>
        </div>
      </div>
    </div>
  );
};

export default POS;
