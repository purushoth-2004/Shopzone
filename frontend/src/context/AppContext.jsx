import React from "react";
import { createContext, useContext, useMemo, useState } from "react";
import api from "../services/api";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("shopzone_user")); } catch { return null; }
  });

  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("shopzone_cart")) || []; } catch { return []; }
  });

  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem("shopzone_wishlist")) || []; } catch { return []; }
  });

  const [lang, setLang] = useState(localStorage.getItem("shopzone_lang") || "en");
  const t = (en, ta) => lang === "ta" ? ta : en;

  const saveCart = next => {
    setCart(next);
    localStorage.setItem("shopzone_cart", JSON.stringify(next));
  };

  const saveWishlist = next => {
    setWishlist(next);
    localStorage.setItem("shopzone_wishlist", JSON.stringify(next));
  };

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    localStorage.setItem("shopzone_token", data.token);
    localStorage.setItem("shopzone_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const register = async form => {
    const { data } = await api.post("/auth/register", form);
    localStorage.setItem("shopzone_token", data.token);
    localStorage.setItem("shopzone_user", JSON.stringify(data.user));
    setUser(data.user);
    return data.message;
  };

  const logout = () => {
    localStorage.removeItem("shopzone_token");
    localStorage.removeItem("shopzone_user");
    setUser(null);
  };

  const addToCart = product => {
    const found = cart.find(x => x._id === product._id);
    saveCart(found
      ? cart.map(x => x._id === product._id ? { ...x, quantity: x.quantity + 1 } : x)
      : [...cart, { ...product, quantity: 1 }]
    );
  };

  const updateQty = (id, quantity) =>
    saveCart(cart.map(x => x._id === id ? { ...x, quantity: Math.max(1, quantity) } : x));

  const removeCart = id => saveCart(cart.filter(x => x._id !== id));
  const clearCart = () => saveCart([]);

  const toggleWishlist = product => {
    const exists = wishlist.some(x => x._id === product._id);
    saveWishlist(exists
      ? wishlist.filter(x => x._id !== product._id)
      : [...wishlist, product]
    );
  };

  const isWishlisted = id => wishlist.some(x => x._id === id);

  const value = useMemo(() => ({
    user, setUser, cart, wishlist, lang, setLang: v => {
      setLang(v);
      localStorage.setItem("shopzone_lang", v);
    },
    t, login, register, logout, addToCart, updateQty,
    removeCart, clearCart, toggleWishlist, isWishlisted
  }), [user, cart, wishlist, lang]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
