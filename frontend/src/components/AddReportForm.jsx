import React, { useState } from "react";
import API from "../api.js";
// import "./AddReportForm.css";

export default function AddReportForm({ memberId, close, refresh }) {
  const [form, setForm] = useState({ test: "", date: "", hospital: "", summary: "" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post(`/family/${memberId}/report`, form);
      refresh();
      close();
    } catch (err) {
      alert(err.response?.data?.msg || "Failed to add report");
    }
  };

  return (
    <div className="add-report-form">
      <h3>Add Report</h3>
      <form onSubmit={submit}>
        <input placeholder="Test" value={form.test} onChange={e=>setForm({...form,test:e.target.value})} required />
        <input type="date" placeholder="Date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required />
        <input placeholder="Hospital" value={form.hospital} onChange={e=>setForm({...form,hospital:e.target.value})} required />
        <textarea placeholder="Summary" value={form.summary} onChange={e=>setForm({...form,summary:e.target.value})} required />
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
