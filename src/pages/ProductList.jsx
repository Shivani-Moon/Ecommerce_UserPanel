import { useState } from "react";
import { products, categories } from "../data/product.js";
import ProductCard from "../components/ProductCard.jsx";

const ProductList = () => {
  const [search,setSearch] = useState("");
  const [selectedCategory,setSelectedCategory] = useState("All");
  const [minPrice,setMinPrice] = useState("");
  const [maxPrice,setMaxPrice] = useState("");

  const filtered = products.filter(p=>{
    const matchesSearch = p.pName.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory==="All" || p.category===selectedCategory;
    const matchesMinPrice = minPrice==="" || p.price>=Number(minPrice);
    const matchesMaxPrice = maxPrice==="" || p.price<=Number(maxPrice);
    return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
  });

  return (
    <div className="container mt-3">
      <div className="row mb-3">
        <div className="col-md-3">
          <h5>Filters</h5>
          <div className="mb-2"><label>Category</label>
            <select className="form-select" value={selectedCategory} onChange={e=>setSelectedCategory(e.target.value)}>
              {categories.map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="mb-2"><label>Min Price</label><input type="number" className="form-control" value={minPrice} onChange={e=>setMinPrice(e.target.value)}/></div>
          <div className="mb-2"><label>Max Price</label><input type="number" className="form-control" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)}/></div>
          <button className="btn btn-secondary w-100 mt-2" onClick={()=>{setSearch(""); setSelectedCategory("All"); setMinPrice(""); setMaxPrice("")}}>Reset</button>
        </div>
        <div className="col-md-9">
          <input type="text" className="form-control mb-3" placeholder="Search Products..." value={search} onChange={e=>setSearch(e.target.value)}/>
          <div className="row g-3">
            {filtered.length===0 ? <p className="text-center">No products found</p> :
              filtered.map(p=><div className="col-md-4 col-lg-3" key={p.id}><ProductCard product={p}/></div>)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
