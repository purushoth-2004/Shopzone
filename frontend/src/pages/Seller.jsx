import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useApp } from "../context/AppContext";
import { Pencil, Trash2, X, Save } from "lucide-react";

const blank = {
  name: "",
  description: "",
  category: "Electronics",
  price: "",
  stock: "",
  imageUrl: ""
};

export default function Seller() {
  const { user } = useApp();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const load = () =>
    Promise.all([
      api.get("/seller/products"),
      api.get("/seller/orders")
    ])
    .then(([p, o]) => {
      setProducts(p.data.products || []);
      setOrders(o.data.orders || []);
    })
    .catch(e => setError(e.response?.data?.message || "Could not load seller dashboard."));

  useEffect(() => {
    load();
  }, []);

  const change = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      };

      const { data } = editingId
        ? await api.patch(`/seller/products/${editingId}`, payload)
        : await api.post("/seller/products", payload);

      setMessage(data.message || (editingId ? "Product updated successfully." : "Product submitted successfully."));
      setForm(blank);
      setEditingId(null);
      await load();
    } catch (e) {
      setError(e.response?.data?.message || "Product operation failed.");
    } finally {
      setLoading(false);
    }
  };

  const editProduct = p => {
    setEditingId(p._id);
    setForm({
      name: p.name || "",
      description: p.description || "",
      category: p.category || "Electronics",
      price: String(p.price ?? ""),
      stock: String(p.stock ?? ""),
      imageUrl: p.imageUrl || ""
    });
    setError("");
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(blank);
  };

  const deleteProduct = async id => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    setError("");
    setMessage("");

    try {
      const { data } = await api.delete(`/seller/products/${id}`);
      setMessage(data.message || "Product removed successfully.");
      await load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not delete product.");
    }
  };

  const updateOrderStatus = async (id, value) => {
    try {
      await api.patch(`/seller/orders/${id}/status`, { status: value });
      setMessage("Order status updated.");
      await load();
    } catch (e) {
      setError(e.response?.data?.message || "Order update failed.");
    }
  };

  if (user?.sellerStatus !== "approved") {
    return (
      <main className="container page">
        <section className="panel">
          <h1>Seller Account</h1>
          <div className="notice">
            Your seller account is <b>{user?.sellerStatus || "pending"}</b>.
            An admin must approve your account before you can list products.
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="container page">
      <h1>Seller Dashboard</h1>

      {(error || message) && (
        <div className={`notice ${error ? "error" : ""}`}>
          {error || message}
        </div>
      )}

      <div className="dashboardGrid">
        <form className="panel" onSubmit={submit}>
          <h2>{editingId ? "Edit Product" : "Add a Product"}</h2>

          <label>
            Product Name
            <input name="name" required value={form.name} onChange={change}/>
          </label>

          <label>
            Description
            <textarea name="description" value={form.description} onChange={change}/>
          </label>

          <label>
            Category
            <select name="category" value={form.category} onChange={change}>
              {["Electronics", "Fashion", "Home", "Beauty", "Books", "Sports", "Other"].map(x =>
                <option key={x} value={x}>{x}</option>
              )}
            </select>
          </label>

          <div className="twoCols">
            <label>
              Price (₹)
              <input name="price" required type="number" min="0.01" step="0.01"
                value={form.price} onChange={change}/>
            </label>

            <label>
              Stock
              <input name="stock" required type="number" min="0"
                value={form.stock} onChange={change}/>
            </label>
          </div>

          <label>
            Image URL
            <input name="imageUrl" value={form.imageUrl} onChange={change}
              placeholder="https://..."/>
          </label>

          <button className="primary full" disabled={loading}>
            {loading ? "Please wait..." : editingId ? <><Save size={16} className="inline"/> Save Changes</> : "Submit Product"}
          </button>

          {editingId && (
            <button type="button" className="full" onClick={cancelEdit}>
              <X size={16} className="inline"/> Cancel Editing
            </button>
          )}
        </form>

        <section className="panel">
          <h2>Your Products ({products.length})</h2>

          {products.length === 0 && <p>No products listed yet.</p>}

          {products.map(p => (
            <div className="adminRow" key={p._id}>
              <div>
                <b>{p.name}</b>
                <small>₹{p.price} · {p.status} · Stock: {p.stock}</small>
              </div>

              <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                <span className="status">{p.status}</span>
                <button type="button" title="Edit product" onClick={() => editProduct(p)}>
                  <Pencil size={16}/>
                </button>
                <button type="button" title="Delete product" onClick={() => deleteProduct(p._id)}>
                  <Trash2 size={16}/>
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>

      <section className="panel pageSection">
        <h2>Orders Containing Your Products ({orders.length})</h2>

        {orders.length === 0 && <p>No orders yet.</p>}

        {orders.map(o => (
          <div className="adminRow" key={o._id}>
            <div>
              <b>#{o._id.slice(-7)} · {o.customer?.name}</b>
              <small>
                {o.items
                  .filter(i => String(i.seller?._id || i.seller) === String(user.id || user._id))
                  .map(i => `${i.name} × ${i.quantity}`)
                  .join(", ")}
              </small>
            </div>

            <select value={o.status} onChange={e => updateOrderStatus(o._id, e.target.value)}>
              {["placed", "confirmed", "packed", "shipped", "delivered"].map(x =>
                <option key={x} value={x}>{x}</option>
              )}
            </select>
          </div>
        ))}
      </section>
    </main>
  );
}
