import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialProducts } from '../data/mockData';

const StoreContext = createContext();

export function StoreProvider({ children }) {
  // Use localStorage to persist state
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('pos_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [salesRecord, setSalesRecord] = useState(() => {
    const saved = localStorage.getItem('pos_sales');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('pos_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('pos_sales', JSON.stringify(salesRecord));
  }, [salesRecord]);

  // Actions
  const addProduct = (product) => {
    setProducts([{ ...product, id: Date.now() }, ...products]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const processSale = (cartItems, total) => {
    const saleId = Date.now();
    const newSale = {
      id: saleId,
      date: new Date().toISOString(),
      items: cartItems,
      total
    };
    
    // deduct stock
    setProducts(currentProducts => {
      const nextProducts = [...currentProducts];
      cartItems.forEach(item => {
        const prodIndex = nextProducts.findIndex(p => p.id === item.id);
        if (prodIndex >= 0) {
          nextProducts[prodIndex].stock -= item.cartQuantity;
        }
      });
      return nextProducts;
    });

    setSalesRecord([newSale, ...salesRecord]);
    return saleId;
  };

  return (
    <StoreContext.Provider value={{
      products,
      salesRecord,
      addProduct,
      updateProduct,
      deleteProduct,
      processSale
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
