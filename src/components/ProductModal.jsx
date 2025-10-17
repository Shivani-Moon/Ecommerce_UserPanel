import { useState } from "react";
import { categories } from "../data/product.js";

const productImages = ["phone1.jpg","shoe1.jpg","laptop1.jpg","watch1.jpg","headphones1.jpg","placeholder.jpg"];

const ProductModal = ({ product, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    pName: product?.pName || "",
    price: product?.price || "",
    brand: product?.brand || "",
    category: product?.category || "Mobiles",
    image: product?.image || "placeholder.jpg",
    id: product?.id || null
  });

  const handleChange = (e) => setFormData(prev => ({...prev, [e.target.name]: e.target.value}));

  const handleSave = () => {
    if(!formData.pName || !formData.price){ alert("Name & Price required"); return; }
    onSave(formData);
  };

  return (
    <div className="modal show d-block" style={{backgroundColor:"rgba(0,0,0,0.5)"}}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{formData.id ? "Edit Product" : "Add Product"}</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-2"><label>Name</label><input className="form-control" name="pName" value={formData.pName} onChange={handleChange}/></div>
            <div className="mb-2"><label>Price</label><input type="number" className="form-control" name="price" value={formData.price} onChange={handleChange}/></div>
            <div className="mb-2"><label>Brand</label><input className="form-control" name="brand" value={formData.brand} onChange={handleChange}/></div>
            <div className="mb-2">
              <label>Category</label>
              <select className="form-select" name="category" value={formData.category} onChange={handleChange}>
                {categories.filter(c=>c!=="All").map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="mb-2">
              <label>Image</label>
              <select className="form-select" name="image" value={formData.image} onChange={handleChange}>
                {productImages.map(img=><option key={img} value={img}>{img}</option>)}
              </select>
              <img src={`/products/${formData.image}`} className="img-fluid mt-2" alt="preview" style={{maxHeight:"150px"}}/>
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave}>Save</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
