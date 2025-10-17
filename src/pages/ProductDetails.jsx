import { useParams } from "react-router-dom";
import { products } from "../data/product.js";
import { useCart } from "../context/CartContext.jsx";
import ProductCard from "../components/ProductCard.jsx";

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find(p=>p.id===Number(id));
  const { addToCart } = useCart();
  if(!product) return <div className="container mt-5"><h4>Product not found</h4></div>;

  const related = products.filter(p=>p.category===product.category && p.id!==product.id);

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-6 text-center">
          <img src={`/products/${product.image}`} alt={product.pName} className="img-fluid" style={{maxHeight:"400px"}}/>
        </div>
        <div className="col-md-6">
          <h3>{product.pName}</h3>
          <p className="text-muted">{product.brand}</p>
          <h4 className="text-success">₹{product.price}</h4>
          <p>{product.description}</p>
          <button className="btn btn-primary" onClick={()=>addToCart(product)}>Add to Cart</button>
        </div>
      </div>

      {related.length>0 && (
        <div className="mt-5">
          <h5>Related Products</h5>
          <div className="row g-3 mt-2">
            {related.map(p=><div className="col-md-3 col-lg-2" key={p.id}><ProductCard product={p}/></div>)}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
