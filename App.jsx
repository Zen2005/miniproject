import { useState } from "react";

const CATEGORIES = ["Bag / Backpack", "Book / Notebook", "Electronics", "ID / Cards", "Keys", "Clothing", "Umbrella", "Stationery", "Wallet / Purse", "Others"];
const LOCATIONS = ["Reading Area", "Study Cubicles", "Computer Section", "Circulation Desk", "Reference Section", "Entrance / Exit", "Restroom Area", "Other"];
const STATUS_OPTIONS = ["Unclaimed", "Claimed"];

const initialItems = [
  { id: 1, itemName: "Blue Umbrella", category: "Umbrella", location: "Reading Area", dateLost: "2025-05-20", description: "Blue foldable umbrella with a wooden handle", finderName: "Library Staff", status: "Unclaimed" },
  { id: 2, itemName: "Black Wallet", category: "Wallet / Purse", location: "Study Cubicles", dateLost: "2025-05-21", description: "Small black leather wallet, contains some cards", finderName: "Juan dela Cruz", status: "Unclaimed" },
];

function generateId() { return Date.now(); }

const statusStyle = (status) =>
  status === "Claimed"
    ? { background: "#EAF3DE", color: "#3B6D11", border: "0.5px solid #97C459" }
    : { background: "#FAEEDA", color: "#854F0B", border: "0.5px solid #EF9F27" };

const emptyForm = { itemName: "", category: "", location: "", dateLost: "", description: "", finderName: "", status: "Unclaimed" };

export default function LibraryLostFound() {
  const [items, setItems] = useState(initialItems);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  const flash = (msg) => { setSuccessMsg(msg); setTimeout(() => setSuccessMsg(""), 2800); };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFilterStatus = (status) => setFilterStatus(status);

  const handleSubmit = () => {
    if (!form.itemName.trim() || !form.category || !form.location || !form.dateLost || !form.finderName.trim()) {
      alert("Please fill in all required fields.");
      return;
    }
    if (editId !== null) {
      setItems(items.map(i => i.id === editId ? { ...form, id: editId } : i));
      flash("Item updated successfully!");
    } else {
      setItems([...items, { ...form, id: generateId() }]);
      flash("Item added successfully!");
    }
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setForm({ itemName: item.itemName, category: item.category, location: item.location, dateLost: item.dateLost, description: item.description, finderName: item.finderName, status: item.status });
    setEditId(item.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setItems(items.filter(i => i.id !== id));
    setDeleteConfirm(null);
    flash("Item removed from records.");
  };

  const handleMarkClaimed = (id) => {
    setItems(items.map(i => i.id === id ? { ...i, status: "Claimed" } : i));
    flash("Item marked as claimed!");
  };

  const handleCancel = () => { setForm(emptyForm); setEditId(null); setShowForm(false); };

  const filtered = items.filter(i => {
    const matchSearch = i.itemName.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase()) || i.category.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || i.status === filterStatus;
    const matchCategory = filterCategory === "All" || i.category === filterCategory;
    return matchSearch && matchStatus && matchCategory;
  });

  const unclaimed = items.filter(i => i.status === "Unclaimed").length;
  const claimed = items.filter(i => i.status === "Claimed").length;

  const stats = [
    { label: "Total Items", value: items.length, bg: "#E6F1FB", color: "#0C447C", status: "All", clickable: false },
    { label: "Unclaimed", value: unclaimed, bg: "#FAEEDA", color: "#854F0B", status: "Unclaimed", clickable: true },
    { label: "Claimed", value: claimed, bg: "#EAF3DE", color: "#3B6D11", status: "Claimed", clickable: true },
  ];

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", maxWidth: 960, margin: "0 auto", padding: "28px 18px", color: "#1a1a1a" }}>

      {/* Header */}
      <div style={{ marginBottom: 28, padding: "18px 16px", borderRadius: 22, background: "#F6F8FB", border: "1px solid #E2E8F0" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginBottom: 14, flexWrap: "wrap", textAlign: "center" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 58, lineHeight: 1.05, fontWeight: 700, color: "#2c9455", letterSpacing: "-0.02em" }}>Library Lost & Found</h1>
            <p style={{ margin: "10px 0 0", fontSize: 16, color: "#505050", letterSpacing: "0.01em" }}>San Juan, Urbiztondo, La Union - LORMA COLLEGES</p>
          </div>
        </div>
        <p style={{ margin: 20, fontSize: 12, color: "#5F5E5A", maxWidth: 740, lineHeight: 1.5 }}>Helping our library community reconnect with lost belongings. If you found something, report it here. If you lost something, check the list.</p>
      </div>

      {/* Success Toast */}
      {successMsg && (
        <div style={{ background: "#EAF3DE", color: "#3B6D11", border: "0.5px solid #97C459", borderRadius: 8, padding: "10px 16px", marginBottom: 16, fontSize: 14, fontWeight: 500 }}>
          ✓ {successMsg}
        </div>
      )}

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 }}>
        {stats.map(card => (
          card.clickable ? (
            <button
              key={card.label}
              type="button"
              onClick={() => handleFilterStatus(card.status)}
              style={{
                background: card.bg,
                borderRadius: 14,
                padding: "18px 16px",
                textAlign: "center",
                border: filterStatus === card.status ? "2px solid #185FA5" : "0.5px solid #D3D1C7",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
                transition: "transform 180ms ease, box-shadow 180ms ease",
                boxShadow: filterStatus === card.status ? "0 8px 20px rgba(24, 95, 165, 0.12)" : "none"
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 700, color: card.color }}>{card.value}</div>
              <div style={{ fontSize: 13, color: card.color, opacity: 0.9 }}>{card.label}</div>
            </button>
          ) : (
            <div
              key={card.label}
              style={{
                background: card.bg,
                borderRadius: 14,
                padding: "18px 16px",
                textAlign: "center",
                border: "0.5px solid #D3D1C7",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 700, color: card.color }}>{card.value}</div>
              <div style={{ fontSize: 13, color: card.color, opacity: 0.9 }}>{card.label}</div>
            </div>
          )
        ))}
      </div>

      {/* Controls Row */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16, alignItems: "center" }}>
        <input
          type="text"
          placeholder="🔍  Search items..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 180, padding: "8px 12px", border: "0.5px solid #B4B2A9", borderRadius: 8, fontSize: 14, outline: "none", background: "#fff" }}
        />
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} style={{ padding: "8px 12px", border: "0.5px solid #B4B2A9", borderRadius: 8, fontSize: 14, background: "#fff", cursor: "pointer" }}>
          <option value="All">All Categories</option>
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button
          onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); }}
          style={{ padding: "8px 18px", background: "#185FA5", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap" }}
        >
          + Report Found Item
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div style={{ background: "#F1EFE8", border: "0.5px solid #D3D1C7", borderRadius: 12, padding: 20, marginBottom: 24 }}>
          <h2 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600, color: "#0C447C" }}>
            {editId !== null ? "✏️ Edit Item Record" : "📝 Report a Found Item"}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { label: "Item Name *", name: "itemName", type: "text", placeholder: "e.g. Blue Umbrella" },
              { label: "Finder's Name *", name: "finderName", type: "text", placeholder: "Your name or 'Library Staff'" },
              { label: "Date Found *", name: "dateLost", type: "date" },
            ].map(f => (
              <div key={f.name}>
                <label style={{ display: "block", fontSize: 13, color: "#5F5E5A", marginBottom: 4, fontWeight: 500 }}>{f.label}</label>
                <input
                  type={f.type}
                  name={f.name}
                  value={form[f.name]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  style={{ width: "100%", padding: "8px 10px", border: "0.5px solid #B4B2A9", borderRadius: 8, fontSize: 14, background: "#fff", boxSizing: "border-box", outline: "none" }}
                />
              </div>
            ))}
            <div>
              <label style={{ display: "block", fontSize: 13, color: "#5F5E5A", marginBottom: 4, fontWeight: 500 }}>Category *</label>
              <select name="category" value={form.category} onChange={handleChange} style={{ width: "100%", padding: "8px 10px", border: "0.5px solid #B4B2A9", borderRadius: 8, fontSize: 14, background: "#fff", boxSizing: "border-box" }}>
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 13, color: "#5F5E5A", marginBottom: 4, fontWeight: 500 }}>Found Location *</label>
              <select name="location" value={form.location} onChange={handleChange} style={{ width: "100%", padding: "8px 10px", border: "0.5px solid #B4B2A9", borderRadius: 8, fontSize: 14, background: "#fff", boxSizing: "border-box" }}>
                <option value="">Select location</option>
                {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 13, color: "#5F5E5A", marginBottom: 4, fontWeight: 500 }}>Status</label>
              <select name="status" value={form.status} onChange={handleChange} style={{ width: "100%", padding: "8px 10px", border: "0.5px solid #B4B2A9", borderRadius: 8, fontSize: 14, background: "#fff", boxSizing: "border-box" }}>
                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <label style={{ display: "block", fontSize: 13, color: "#5F5E5A", marginBottom: 4, fontWeight: 500 }}>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the item to help the owner identify it (color, brand, contents, etc.)"
              rows={3}
              style={{ width: "100%", padding: "8px 10px", border: "0.5px solid #B4B2A9", borderRadius: 8, fontSize: 14, background: "#fff", boxSizing: "border-box", resize: "vertical", fontFamily: "inherit", outline: "none" }}
            />
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button onClick={handleSubmit} style={{ padding: "9px 22px", background: "#185FA5", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
              {editId !== null ? "Update Record" : "Submit Report"}
            </button>
            <button onClick={handleCancel} style={{ padding: "9px 18px", background: "transparent", color: "#5F5E5A", border: "0.5px solid #B4B2A9", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div style={{ background: "#FCEBEB", border: "0.5px solid #F09595", borderRadius: 10, padding: "14px 18px", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <span style={{ fontSize: 14, color: "#791F1F" }}>Are you sure you want to delete this record? This cannot be undone.</span>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => handleDelete(deleteConfirm)} style={{ padding: "7px 16px", background: "#A32D2D", color: "#fff", border: "none", borderRadius: 7, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Yes, Delete</button>
            <button onClick={() => setDeleteConfirm(null)} style={{ padding: "7px 14px", background: "transparent", color: "#5F5E5A", border: "0.5px solid #B4B2A9", borderRadius: 7, fontSize: 13, cursor: "pointer" }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Items List */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "48px 16px", color: "#888780" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
          <div style={{ fontSize: 15, fontWeight: 500 }}>No items found</div>
          <div style={{ fontSize: 13, marginTop: 4 }}>Try adjusting your search or filter, or report a new found item.</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map(item => (
            <div key={item.id} style={{ background: "#fff", border: "0.5px solid #D3D1C7", borderRadius: 12, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#0C447C" }}>{item.itemName}</div>
                    <div style={{ fontSize: 12, color: "#888780", marginTop: 2 }}>
                      {item.category} · Found at {item.location} · {item.dateLost}
                    </div>
                  </div>
                </div>
                <span style={{ ...statusStyle(item.status), fontSize: 12, fontWeight: 500, padding: "3px 10px", borderRadius: 20, whiteSpace: "nowrap" }}>
                  {item.status}
                </span>
              </div>
              {item.description && (
                <p style={{ margin: 0, fontSize: 13, color: "#5F5E5A", lineHeight: 1.5 }}>{item.description}</p>
              )}
              <div style={{ fontSize: 12, color: "#B4B2A9" }}>Reported by: <span style={{ color: "#5F5E5A", fontWeight: 500 }}>{item.finderName}</span></div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
                {item.status === "Unclaimed" && (
                  <button onClick={() => handleMarkClaimed(item.id)} style={{ padding: "6px 14px", background: "#EAF3DE", color: "#3B6D11", border: "0.5px solid #97C459", borderRadius: 7, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>
                    ✓ Mark as Claimed
                  </button>
                )}
                <button onClick={() => handleEdit(item)} style={{ padding: "6px 14px", background: "#E6F1FB", color: "#185FA5", border: "0.5px solid #85B7EB", borderRadius: 7, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>
                  ✏️ Edit
                </button>
                <button onClick={() => setDeleteConfirm(item.id)} style={{ padding: "6px 14px", background: "#FCEBEB", color: "#A32D2D", border: "0.5px solid #F09595", borderRadius: 7, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer count */}
      <div style={{ marginTop: 20, fontSize: 13, color: "#B4B2A9", textAlign: "right" }}>
        Showing {filtered.length} of {items.length} {items.length === 1 ? "item" : "items"}
      </div>
    </div>
  );
}