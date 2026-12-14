import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useApp } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const { wishlist } = useApp();

  return (
    <main className="container page">
      <h1><Heart size={25} className="inline"/> My Wishlist</h1>
      <p>Your saved products ({wishlist.length})</p>

      {wishlist.length === 0 ? (
        <section className="panel" style={{textAlign:"center",padding:40}}>
          <Heart size={42} color="#e52b65"/>
          <h2>Your wishlist is empty</h2>
          <p>Save products you love and find them here.</p>
          <Link className="primary" to="/">Continue Shopping</Link>
        </section>
      ) : (
        <div className="productGrid" style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",
          gap:18,
          marginTop:24
        }}>
          {wishlist.map(product => (
            <ProductCard key={product._id} product={product}/>
          ))}
        </div>
      )}
    </main>
  );
}
