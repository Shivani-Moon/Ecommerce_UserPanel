import { useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import ProductModal from "../components/ProductModal.jsx";
import { products as initialProducts } from "../data/product.js";

const Admin = () => {
  const [products,setProducts] = useState(initialProducts);
  const [modal, setModal] = useState({show:false,product:null});

  const handleSave = (p)=>{
    if(p.id){
      setProducts(prev=>prev.map(pr=>pr.id===p.id?p:pr));
    } else {
      p.id = products.length+1;
      setProducts(prev=>[...prev,p]);
    }
    setModal({show:false,product:null});
  };

  const handleDelete = (id)=>{
    if(window.confirm("Delete this product?")) setProducts(prev=>prev.filter(p=>p.id!==id));
  };

  return (
    <div className="container mt-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Admin Panel</h3>
        <button className="btn btn-primary" onClick={()=>setModal({show:true,product:null})}>Add Product</button>
      </div>
      <div className="row g-3">
        {products.map(p=><div className="col-md-4 col-lg-3" key={p.id}>
          <ProductCard product={p} isAdmin={true} onDelete={handleDelete} onEdit={()=>setModal({show:true,product:p})}/>
        </div>)}
      </div>
      {modal.show && <ProductModal product={modal.product} onSave={handleSave} onClose={()=>setModal({show:false,product:null})}/>}
    </div>
  );
};

export default Admin;
