import React from 'react';
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import { Search, Truck, ShieldCheck, Headphones, Smartphone, Shirt, Sofa, Sparkles, BookOpen, Dumbbell, SlidersHorizontal } from "lucide-react";
import { useApp } from "../context/AppContext";
const categories=[{name:"Electronics",icon:Smartphone},{name:"Fashion",icon:Shirt},{name:"Home",icon:Sofa},{name:"Beauty",icon:Sparkles},{name:"Books",icon:BookOpen},{name:"Sports",icon:Dumbbell}];
export default function Home() {
  const { t } = useApp(); const navigate=useNavigate(); const { category: routeCategory }=useParams();
  const [products,setProducts]=useState([]),[q,setQ]=useState(""),[category,setCategory]=useState(routeCategory||""),[error,setError]=useState(""),[loading,setLoading]=useState(true),[sort,setSort]=useState("newest");
  const load=async(search=q,cat=category)=>{setLoading(true);try{const {data}=await api.get("/products",{params:{q:search,category:cat}});setProducts(data.products||[]);setError("");}catch(e){setError(e.response?.data?.message||"Cannot connect to ShopZone API. Start the backend and check the API URL.");}finally{setLoading(false);}};
  useEffect(()=>{const c=routeCategory||"";setCategory(c);load(q,c);},[]);
  const chooseCategory=c=>{if(c){navigate(`/category/${encodeURIComponent(c)}`);}else{navigate("/");}};
  const visible=[...products].sort((a,b)=>sort==="priceLow"?a.price-b.price:sort==="priceHigh"?b.price-a.price:sort==="name"?a.name.localeCompare(b.name):new Date(b.createdAt)-new Date(a.createdAt));
  return <main className="container homeMain">
    <section className="hero"><div className="heroCopy"><span className="heroKicker">THE BIG SHOPPING EXPERIENCE</span><h1>Everything you love.<br/><em>All in one place.</em></h1><p>Discover great deals on mobiles, fashion, electronics and more.</p><form className="search" onSubmit={e=>{e.preventDefault();load(q,category);}}><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search for products, brands and more"/><button>Search</button></form><div className="heroTrust"><span>✓ Easy shopping</span><span>✓ Great value</span><span>✓ Trusted sellers</span></div></div><div className="heroVisual"><div className="heroOrb">🛍️</div><div className="dealBubble"><b>SHOP MORE</b><strong>SAVE MORE</strong><small>Deals you'll love</small></div><div className="heroMini">✨</div></div></section>
    <section className="categoryShelf"><div className="shelfTitle"><div><small>SHOP BY CATEGORY</small><h2>What are you looking for?</h2></div></div><div className="categoryTiles">{categories.map(({name,icon:Icon})=><button className={category===name?"categoryTile selected":"categoryTile"} key={name} onClick={()=>chooseCategory(category===name?"":name)}><span><Icon size={25}/></span><b>{name}</b></button>)}</div></section>
    <section className="dealBanner"><div><small>SHOPZONE SPECIAL</small><h2>Deals worth the click.</h2><p>Find your next favourite at a price you'll love.</p></div><div className="dealEmoji">🎁</div><button onClick={()=>{chooseCategory("");window.scrollTo({top:650,behavior:"smooth"});}}>Explore deals →</button></section>
    <section className="benefits"><div><Truck/><span><b>Convenient delivery</b><small>Shop from the comfort of home</small></span></div><div><ShieldCheck/><span><b>Trusted marketplace</b><small>Products from verified sellers</small></span></div><div><Headphones/><span><b>Customer support</b><small>We're here to help</small></span></div></section>
    <section className="productsSection"><div className="sectionHead"><div><small>HANDPICKED FOR YOU</small><h2>{category||"Popular products"}</h2><p>Explore products picked for everyday life</p></div><label className="sortControl"><SlidersHorizontal size={16}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Recommended</option><option value="priceLow">Price: Low to High</option><option value="priceHigh">Price: High to Low</option><option value="name">Name</option></select></label></div>
      {error&&<div className="notice error">{error}</div>}{loading?<div className="empty"><div className="loader"/>Loading products...</div>:visible.length?<div className="productGrid">{visible.map(p=><ProductCard key={p._id} product={p}/>)}</div>:<div className="empty"><div>🛒</div><h3>No products found</h3><p>Try another search or category. Admin-approved seller products appear here.</p><button className="primary" onClick={()=>{setQ("");chooseCategory("");}}>Show all products</button></div>}
    </section>
  </main>;
}
