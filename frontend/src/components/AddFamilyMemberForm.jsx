import React, { useState } from "react";
import API from "../api.js";
import "../styles/Dashboard.css";

export default function AddMemberForm({ close, refresh }) {
  const [form, setForm] = useState({ name: "", relation: "" });

 const submit = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token"); // JWT token from login
    const res = await API.post(
      "/family",
      {
        name: form.name,
        relation: form.relation,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log("Response:", res.data);
    refresh(); // update dashboard
    close();   // close form
  } catch (err) {
    console.error("Add family error:", err.response || err);
    alert(err.response?.data?.msg || "Failed to add family member");
  }
};

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Add Family Member</h2>
        <form onSubmit={submit}>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            placeholder="Relation"
            value={form.relation}
            onChange={(e) => setForm({ ...form, relation: e.target.value })}
            required
          />
          <div className="modal-actions">
            <button type="submit">Add</button>
            <button type="button" onClick={close}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
