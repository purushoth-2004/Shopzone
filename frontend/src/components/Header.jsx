import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart, Store, UserCircle, LogOut, Package,
  ShieldCheck, Heart, Bell, CheckCheck, ChevronDown
} from "lucide-react";
import { useApp } from "../context/AppContext";
import api from "../services/api";

export default function Header() {
  const { user, cart, logout, lang, setLang } = useApp();
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const categories = [
    ["Electronics", "Electronics"],
    ["Fashion", "Fashion"],
    ["Home & Furniture", "Home"],
    ["Beauty", "Beauty"],
    ["Books", "Books"],
    ["Sports", "Sports"]
  ];

  const loadNotifications = async () => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }
    try {
      const { data } = await api.get("/notifications");
      setNotifications(data.notifications || []);
      setUnreadCount(data.unreadCount || 0);
    } catch (error) {
      console.warn("Notifications unavailable:", error.response?.status || error.message);
    }
  };

  useEffect(() => {
    loadNotifications();
    if (!user) return;
    const timer = setInterval(loadNotifications, 30000);
    return () => clearInterval(timer);
  }, [user]);

  const markOneRead = async (item) => {
    try {
      if (!item.isRead) await api.patch(`/notifications/${item._id}/read`);
      setNotifications(old => old.map(n =>
        n._id === item._id ? { ...n, isRead: true } : n
      ));
      setUnreadCount(old => Math.max(0, old - (item.isRead ? 0 : 1)));
      setShowNotifications(false);
      if (item.link) navigate(item.link);
    } catch (error) {
      console.error("Notification update failed:", error);
    }
  };

  const markAllRead = async () => {
    try {
      await api.patch("/notifications/read-all");
      setNotifications(old => old.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error("Could not mark notifications as read:", error);
    }
  };

  const handleLogout = () => {
    setShowProfile(false);
    logout();
    navigate("/");
  };

  return (
    <>
      <div className="szp-topbar">
        <div className="szp-container szp-topbar-inner">
          <span>Big savings. Better choices. Every day.</span>
          <span>ShopZone | Your online shopping destination</span>
        </div>
      </div>

      <header className="szp-header">
        <div className="szp-container szp-main">
          <Link className="szp-brand" to="/">
            <span className="szp-brand-name">Shop<span>Zone</span></span>
            <small>HAPPY SHOPPING</small>
          </Link>

          <Link className="szp-seller-link" to="/register?role=seller">
            <Store size={18}/>
            <span>Become a Seller</span>
          </Link>

          <div className="szp-actions">
            <button
              className="szp-language"
              onClick={() => setLang(lang === "en" ? "ta" : "en")}
            >
              {lang === "en" ? "தமிழ்" : "English"}
            </button>

            {user ? (
              <>
                <div className="szp-menu">
                  <button
                    className="szp-account"
                    onClick={() => {
                      setShowProfile(!showProfile);
                      setShowNotifications(false);
                    }}
                  >
                    <span className="szp-account-icon">
                      {user.role === "admin"
                        ? <ShieldCheck size={20}/>
                        : <UserCircle size={20}/>}
                    </span>
                    <span className="szp-account-label">
                      <small>Hello, {user.name?.split(" ")[0] || "User"}</small>
                      <strong>
                        {user.role === "admin" ? "Admin" :
                         user.role === "seller" ? "Seller Account" : "My Account"}
                      </strong>
                    </span>
                    <ChevronDown size={15}/>
                  </button>

                  {showProfile && (
                    <div className="szp-dropdown">
                      <div className="szp-user-card">
                        <div className="szp-avatar">
                          {(user.name || "U").charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{user.name}</strong>
                          <small>{user.email}</small>
                          <span>{user.role?.toUpperCase()}</span>
                        </div>
                      </div>

                      <Link to="/profile" onClick={() => setShowProfile(false)}>
                        <UserCircle size={18}/> My Profile
                      </Link>

                      {user.role === "customer" && (
                        <Link to="/orders" onClick={() => setShowProfile(false)}>
                          <Package size={18}/> My Orders
                        </Link>
                      )}

                      {user.role === "seller" && (
                        <Link to="/seller" onClick={() => setShowProfile(false)}>
                          <Store size={18}/> Seller Dashboard
                        </Link>
                      )}

                      {user.role === "admin" && (
                        <Link to="/admin" onClick={() => setShowProfile(false)}>
                          <ShieldCheck size={18}/> Admin Dashboard
                        </Link>
                      )}

                      <button className="szp-logout" onClick={handleLogout}>
                        <LogOut size={18}/> Logout
                      </button>
                    </div>
                  )}
                </div>

                <div className="szp-menu">
                  <button
                    className="szp-icon-button"
                    title="Notifications"
                    onClick={() => {
                      setShowNotifications(!showNotifications);
                      setShowProfile(false);
                      if (!showNotifications) loadNotifications();
                    }}
                  >
                    <Bell size={21}/>
                    {unreadCount > 0 && (
                      <span className="szp-count">
                        {unreadCount > 99 ? "99+" : unreadCount}
                      </span>
                    )}
                  </button>

                  {showNotifications && (
                    <div className="szp-notifications">
                      <div className="szp-notification-heading">
                        <strong>Notifications</strong>
                        <button onClick={markAllRead} disabled={!unreadCount}>
                          <CheckCheck size={15}/> Read all
                        </button>
                      </div>

                      {notifications.length === 0 ? (
                        <div className="szp-empty">
                          <Bell size={30}/>
                          <p>No notifications yet</p>
                        </div>
                      ) : (
                        <div className="szp-notification-list">
                          {notifications.map(item => (
                            <button
                              key={item._id}
                              className={`szp-notification-item ${item.isRead ? "" : "unread"}`}
                              onClick={() => markOneRead(item)}
                            >
                              <span className="szp-notification-dot"/>
                              <span>
                                <strong>{item.title}</strong>
                                <small>{item.message}</small>
                                <time>{new Date(item.createdAt).toLocaleString()}</time>
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link className="szp-login" to="/login">
                <UserCircle size={19}/> Login
              </Link>
            )}

            <Link to="/wishlist" className="szp-action-link">
              <Heart size={20}/>
              <span>Wishlist</span>
            </Link>

            {user?.role === "customer" && (
              <Link to="/orders" className="szp-action-link">
                <Package size={20}/>
                <span>Orders</span>
              </Link>
            )}

            <Link to="/cart" className="szp-cart">
              <ShoppingCart size={21}/>
              <span>Cart</span>
              <b>{cart.reduce((n, item) => n + item.quantity, 0)}</b>
            </Link>
          </div>
        </div>
      </header>

      <nav className="szp-categories">
        <div className="szp-container szp-category-inner">
          {categories.map(([label, category]) => (
            <Link key={category} to={`/category/${encodeURIComponent(category)}`}>
              {label}
            </Link>
          ))}
          <Link to="/">Top Offers</Link>
        </div>
      </nav>
    </>
  );
}
