import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Category() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get("/products", { params: { category } })
      .then(({ data }) => setProducts(data.products || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <main className="container homeMain">
      <p><Link to="/">? Back to Home</Link></p>
      <h1>{category} Products</h1>
      {loading ? <p>Loading products...</p> :
        products.length ? (
          <div className="productGrid">
            {products.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        ) : <p>No products available in {category}.</p>}
    </main>
  );
}
