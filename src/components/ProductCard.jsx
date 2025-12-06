import '../style/ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.images && product.images[0] ? product.images[0] : 'https://via.placeholder.com/300x300'}
          alt={product.title}
          className="product-image"
        />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-description">
          {product.description || 'Sin descripción disponible'}
        </p>
        <p className="product-price">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;

