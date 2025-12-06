import { useState, useEffect } from 'react';
import { api } from '../services/api';
import ProductCard from './ProductCard';
import '../style/ProductsView.css';

const ProductsView = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleProductAdded = () => {
    loadProducts();
  };

  if (loading) {
    return (
      <div className="products-view">
        <h2 className="view-title">Products Available</h2>
        <div className="loading">Cargando productos...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="products-view">
        <h2 className="view-title">Products Available</h2>
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="products-view">
      <h2 className="view-title">Products Available</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsView;

