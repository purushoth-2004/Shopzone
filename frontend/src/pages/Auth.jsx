import React from 'react';
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
export default function Auth({ mode="login" }) {
  const isLogin=mode==="login", {login,register,t}=useApp(), navigate=useNavigate();
  const [params]=useSearchParams();
  const [form,setForm]=useState({name:"",email:"",password:"",role:params.get("role")==="seller"?"seller":"customer"});
  const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async e=>{e.preventDefault();setBusy(true);setError("");try{if(isLogin) await login(form.email,form.password); else {const msg=await register(form); alert(msg);} navigate("/");}catch(err){setError(err.response?.data?.message||"Something went wrong.");}finally{setBusy(false);}};
  return <main className="authWrap"><form className="authCard" onSubmit={submit}><span className="eyebrow">WELCOME TO SHOPZONE</span><h1>{isLogin?t("Welcome back","மீண்டும் வருக"):t("Create your account","கணக்கை உருவாக்குங்கள்")}</h1><p>{isLogin?t("Sign in to continue shopping.","தொடர உள்நுழையுங்கள்."):t("Join our shopping community.","எங்கள் ஷாப்பிங் சமூகத்தில் இணையுங்கள்.")}</p>
    {!isLogin && <><label>{t("Full name","முழு பெயர்")}<input name="name" required value={form.name} onChange={change}/></label><label>{t("Account type","கணக்கு வகை")}<select name="role" value={form.role} onChange={change}><option value="customer">Customer</option><option value="seller">Seller</option></select></label></>}
    <label>Email<input name="email" type="email" required value={form.email} onChange={change}/></label><label>Password<input name="password" type="password" minLength="8" required value={form.password} onChange={change}/></label>
    {error&&<div className="notice error">{error}</div>}<button className="primary full" disabled={busy}>{busy?"Please wait...":isLogin?t("Sign in","உள்நுழை"):t("Create account","கணக்கு உருவாக்கு")}</button>
    <div className="authFoot">{isLogin?<>New to ShopZone? <Link to="/register">Create account</Link><br/><Link to="/register?role=seller">Become a seller</Link></>:<>Already registered? <Link to="/login">Sign in</Link></>}</div>
  </form></main>;
}
