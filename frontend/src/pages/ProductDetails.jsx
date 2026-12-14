import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ShoppingCart, ArrowLeft, Star } from "lucide-react";
import api from "../services/api";
import { useApp } from "../context/AppContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useApp();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(({ data }) => setProduct(data.product))
      .catch(e => setError(e.response?.data?.message || "Product not found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <main className="container page">Loading product...</main>;
  if (error || !product) return <main className="container page"><div className="notice error">{error || "Product not found."}</div><Link to="/">Back to Home</Link></main>;

  return (
    <main className="container page">
      <p><Link to="/"><ArrowLeft size={15} className="inline" /> Back to shopping</Link></p>
      <section className="panel" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:30,marginTop:20}}>
        <div style={{background:"#f8f9fc",padding:20,minHeight:300,display:"grid",placeItems:"center"}}>
          <img src={product.imageUrl} alt={product.name} style={{maxWidth:"100%",maxHeight:380,objectFit:"contain"}} />
        </div>
        <div>
          <small className="productCategory">{product.category}</small>
          <h1>{product.name}</h1>
          <div className="ratingLine"><span><Star size={12} fill="currentColor"/> {Number(product.ratingAverage || 4.2).toFixed(1)}</span></div>
          <h2 style={{fontSize:28}}>₹{Number(product.price).toLocaleString("en-IN")}</h2>
          <p>{product.description || "Quality product from ShopZone."}</p>
          <p>Seller: {product.seller?.name || "ShopZone seller"}</p>
          <p>{product.stock > 0 ? `In stock: ${product.stock}` : "Out of stock"}</p>
          <button className="primary" disabled={!product.stock} onClick={() => addToCart(product)}>
            <ShoppingCart size={17} className="inline"/> Add to Cart
          </button>
        </div>
      </section>
    </main>
  );
}
