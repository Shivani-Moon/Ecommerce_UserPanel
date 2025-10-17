import { useCart } from "../context/CartContext.jsx";

const Cart = () => {
  const { cart, removeFromCart } = useCart();
  const total = cart.reduce((acc,p)=>acc+p.price*p.qty,0);

  return (
    <div className="container mt-3">
      <h3>My Cart</h3>
      {cart.length===0 ? <p>Cart is empty</p> :
        <table className="table table-bordered">
          <thead><tr><th>Name</th><th>Price</th><th>Qty</th><th>Total</th><th>Action</th></tr></thead>
          <tbody>
            {cart.map(p=><tr key={p.id}><td>{p.pName}</td><td>₹{p.price}</td><td>{p.qty}</td><td>₹{p.price*p.qty}</td><td><button className="btn btn-danger btn-sm" onClick={()=>removeFromCart(p.id)}>Remove</button></td></tr>)}
            <tr><td colSpan="3" className="text-end fw-bold">Total</td><td colSpan="2" className="fw-bold">₹{total}</td></tr>
          </tbody>
        </table>
      }
    </div>
  );
};

export default Cart;
