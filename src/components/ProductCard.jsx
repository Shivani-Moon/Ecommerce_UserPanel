import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const ProductCard = ({ product, isAdmin=false, onDelete, onEdit }) => {
  const { addToCart } = useCart();
  const imagePath = `/products/${product.image || "placeholder.jpg"}`;

  return (
    <div className="card h-100 shadow-sm border-0">
      <img src={imagePath} className="card-img-top" alt={product.pName} style={{height:"220px", objectFit:"cover"}}/>
      <div className="card-body text-center">
        <h6 className="card-title fw-bold">{product.pName}</h6>
        <p className="text-success fw-semibold mb-1">₹{product.price}</p>
        <small className="text-muted d-block mb-2">{product.brand}</small>

        {!isAdmin ? (
          <div>
            <Link to={`/product/${product.id}`} className="btn btn-outline-primary btn-sm me-2">View</Link>
            <button className="btn btn-primary btn-sm" onClick={()=>addToCart(product)}>Add to Cart</button>
          </div>
        ) : (
          <div className="mt-2">
            <button className="btn btn-warning btn-sm me-2" onClick={onEdit}>Edit</button>
            <button className="btn btn-danger btn-sm" onClick={()=>onDelete(product.id)}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
