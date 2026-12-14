import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Star, CheckCircle2, Heart } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, t } = useApp();
  const price = Number(product.price) || 0;
  const saved = isWishlisted(product._id);

  return (
    <article className="productCard">
      <div className="productImageWrap" style={{position:"relative"}}>
        <Link to={`/product/${product._id}`}>
          <img src={product.imageUrl || "https://placehold.co/600x500?text=ShopZone"}
            alt={product.name}
            onError={e => { e.currentTarget.src = "https://placehold.co/600x500?text=ShopZone"; }}
          />
          <span className="productBadge">Special price</span>
        </Link>
        <button
          type="button"
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          title={saved ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(product)}
          style={{
            position:"absolute", top:10, right:10, zIndex:2,
            width:36, height:36, borderRadius:"50%",
            background:"#fff", color:saved ? "#e52b65" : "#555",
            border:"1px solid #eee", display:"grid", placeItems:"center",
            cursor:"pointer"
          }}
        >
          <Heart size={19} fill={saved ? "currentColor" : "none"}/>
        </button>
      </div>

      <div className="productInfo">
        <small className="productCategory">{product.category}</small>
        <Link to={`/product/${product._id}`}><h3>{product.name}</h3></Link>
        <p className="sellerName">by {product.seller?.name || "ShopZone seller"}</p>
        <div className="ratingLine">
          <span><Star size={12} fill="currentColor"/> {Number(product.ratingAverage || 4.2).toFixed(1)}</span>
          <small><CheckCircle2 size={12}/> Assured quality</small>
        </div>
        <div className="productBottom">
          <div>
            <strong>₹{price.toLocaleString("en-IN")}</strong>
            <small>Inclusive of all taxes</small>
          </div>
          <button disabled={!product.stock} onClick={() => addToCart(product)}>
            <ShoppingCart size={15}/>{t("Add","சேர்")}
          </button>
        </div>
      </div>
    </article>
  );
}
