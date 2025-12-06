import { useState, useEffect } from 'react';
import { api } from '../services/api';
import '../style/CategoriesView.css';

const CategoriesView = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getCategories();
      setCategories(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="categories-view">
        <h2 className="view-title">Categories</h2>
        <div className="loading">Cargando categorías...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="categories-view">
        <h2 className="view-title">Categories</h2>
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="categories-view">
      <h2 className="view-title">Categories</h2>
      <div className="categories-grid">
        {categories.map((category) => (
          <div key={category.id} className="category-card">
            <div className="category-image-container">
              {category.image && (
                <img
                  src={category.image}
                  alt={category.name}
                  className="category-image"
                />
              )}
            </div>
            <div className="category-info">
              <h3 className="category-name">{category.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesView;

