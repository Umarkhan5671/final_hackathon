import React, { useEffect, useState } from "react";
import API from "../api.js";
import Header from "./Header.jsx";
import AddMemberForm from "./AddFamilyMemberForm.jsx";
import MemberCard from "./FamilyMemberCard.jsx";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const username = localStorage.getItem("username");
  const [members, setMembers] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);

const fetchMembers = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await API.get("/family", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setMembers(res.data);
  } catch (err) {
    console.error("Fetch members error:", err.response || err);
    alert("Failed to fetch family members");
  }
};
  useEffect(() => {
    fetchMembers();
  }, []);

  return (
    <div>
      <Header username={username} />
      <main className="dashboard-main">
        <div className="dashboard-grid">
          <div className="add-member-card" onClick={() => setShowAddForm(true)}>
            + Add Family Member
          </div>

          {members.map(member => (
            <MemberCard key={member._id} member={member} refresh={fetchMembers} />
          ))}
        </div>

        {showAddForm && <AddMemberForm close={() => setShowAddForm(false)} refresh={fetchMembers} />}
      </main>
    </div>
  );
}
