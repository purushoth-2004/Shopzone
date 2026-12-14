import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart, Store, UserCircle, LogOut,
  Package, ShieldCheck, Heart
} from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Header() {
  const { user, cart, logout, lang, setLang } = useApp();
  const navigate = useNavigate();

  const categories = [
    ["Electronics", "Electronics"],
    ["Fashion", "Fashion"],
    ["Home & Furniture", "Home"],
    ["Beauty", "Beauty"],
    ["Books", "Books"],
    ["Sports", "Sports"]
  ];

  return <>
    <div className="topStrip">
      <div className="container topStripInner">
        <span>Big savings. Better choices. Every day.</span>
        <span>ShopZone · Your online shopping destination</span>
      </div>
    </div>

    <header className="header">
      <div className="headerMain container">
        <Link className="brand" to="/">
          shop<span>zone</span>
          <small>happy shopping</small>
        </Link>

        <Link className="sellerTop" to="/register?role=seller">
          <Store size={16}/> Become a Seller
        </Link>

        <div className="headerActions">
          <button className="lang" onClick={() => setLang(lang === "en" ? "ta" : "en")}>
            {lang === "en" ? "தமிழ்" : "English"}
          </button>

          {user ? <>
            <span className="welcome">Hello, {user.name.split(" ")[0]}</span>
            <button className="accountBtn" onClick={() =>
              navigate(user.role === "admin" ? "/admin" : user.role === "seller" ? "/seller" : "/orders")
            }>
              {user.role === "admin" ? <ShieldCheck size={18}/> : <UserCircle size={18}/>}
              {user.role === "admin" ? "Admin" : user.role === "seller" ? "Seller" : "Account"}
            </button>
            <button className="iconBtn" title="Logout" onClick={() => {
              logout();
              navigate("/");
            }}>
              <LogOut size={18}/>
            </button>
          </> : (
            <Link className="loginBtn" to="/login">
              <UserCircle size={17}/> Login
            </Link>
          )}

          <Link to="/wishlist" className="ordersTop">
            <Heart size={18}/> Wishlist
          </Link>

          <Link to="/orders" className="ordersTop">
            <Package size={18}/> Orders
          </Link>

          <Link to="/cart" className="cartLink">
            <ShoppingCart size={19}/> Cart
            <b>{cart.reduce((n, x) => n + x.quantity, 0)}</b>
          </Link>
        </div>
      </div>
    </header>

    <nav className="categoryNav">
      <div className="container categoryNavInner">
        {categories.map(([label, category]) => (
          <Link key={category} to={`/category/${encodeURIComponent(category)}`}>
            {label}
          </Link>
        ))}
        <Link to="/">Top Offers</Link>
      </div>
    </nav>
  </>;
}
