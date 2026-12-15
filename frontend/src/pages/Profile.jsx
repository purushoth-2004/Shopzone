import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import api from "../services/api";
import { UserCircle, Mail, Phone, MapPin, Save, ShieldCheck, User, Pencil } from "lucide-react";
import "./Profile.css";

export default function Profile() {
  const { user, setUser } = useApp();

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: user?.address || ""
  });

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const { data } = await api.put("/auth/profile", form);
      setUser(data.user);
      localStorage.setItem("shopzone_user", JSON.stringify(data.user));
      setMessage("Your profile has been updated successfully.");
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update profile.");
    } finally {
      setLoading(false);
    }
  };

  const initial = (user?.name || "U").charAt(0).toUpperCase();

  return (
    <main className="profilePage">
      <div className="profileHeading">
        <div>
          <span className="profileEyebrow">ACCOUNT SETTINGS</span>
          <h1>My Profile</h1>
          <p>Manage your personal information and account details.</p>
        </div>
        <div className="profileSecure">
          <ShieldCheck size={19} />
          Secure Account
        </div>
      </div>

      <div className="profileLayout">
        <aside className="profileSidebar">
          <div className="profileAvatar">{initial}</div>
          <h2>{user?.name || "ShopZone User"}</h2>
          <p>{user?.email || ""}</p>
          <span className="profileRole">{user?.role || "customer"}</span>
          <div className="profileSidebarLine" />
          <div className="profileSidebarInfo">
            <ShieldCheck size={18} />
            Your account information is protected.
          </div>
        </aside>

        <section className="profileCard">
          <div className="profileCardHeading">
            <div>
              <h2><UserCircle size={22} /> Personal Information</h2>
              <p>Update your details below.</p>
            </div>
            {!editing && (
              <button className="profileEditBtn" onClick={() => setEditing(true)}>
                <Pencil size={16} /> Edit Profile
              </button>
            )}
          </div>

          {message && <div className="profileSuccess">{message}</div>}
          {error && <div className="profileError">{error}</div>}

          <form onSubmit={submit}>
            <div className="profileField">
              <label><User size={16} /> Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={change}
                placeholder="Enter your full name"
                disabled={!editing}
                required
                maxLength={80}
              />
            </div>

            <div className="profileField">
              <label><Mail size={16} /> Email Address</label>
              <input
                value={user?.email || ""}
                disabled
                className="profileReadOnly"
              />
              <small>Email address cannot be changed here.</small>
            </div>

            <div className="profileField">
              <label><Phone size={16} /> Phone Number</label>
              <input
                name="phone"
                value={form.phone}
                onChange={change}
                placeholder="Enter your phone number"
                disabled={!editing}
                maxLength={20}
              />
            </div>

            <div className="profileField">
              <label><MapPin size={16} /> Delivery Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={change}
                placeholder="Enter your complete address"
                rows={4}
                disabled={!editing}
              />
            </div>

            {editing && (
              <div className="profileActions">
                <button
                  type="button"
                  className="profileCancelBtn"
                  onClick={() => {
                    setForm({
                      name: user?.name || "",
                      phone: user?.phone || "",
                      address: user?.address || ""
                    });
                    setEditing(false);
                    setError("");
                    setMessage("");
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="profileSaveBtn" disabled={loading}>
                  <Save size={17} />
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </form>
        </section>
      </div>
    </main>
  );
}
