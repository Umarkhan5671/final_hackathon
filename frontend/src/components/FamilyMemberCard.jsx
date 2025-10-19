import React, { useState } from "react";
import API from "../api";
import FamilyMemberDetail from "./FamilyMemberDetail";

export default function FamilyMemberCard({ member, refresh }) {
  const [showDetail, setShowDetail] = useState(false);

  const handleDelete = async ()=>{
    if(window.confirm("Delete this member?")){
      await API.delete(`/family/${member._id}`);
      refresh();
    }
  };

  return (
    <div className="member-card">
      <h3>{member.name}</h3>
      <p>{member.relation}</p>
      <div className="member-actions">
        <button onClick={()=>setShowDetail(true)}>View</button>
        <button onClick={handleDelete}>Delete</button>
      </div>

      {showDetail && <FamilyMemberDetail member={member} close={()=>setShowDetail(false)}/>}
    </div>
  );
}
