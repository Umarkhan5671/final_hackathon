import React, { useEffect, useState } from "react";
import API from "../api";
import AddReportForm from "./AddReportForm";

export default function FamilyMemberDetail({ member, close }) {
  const [reports, setReports] = useState([]);
  const [showAddReport, setShowAddReport] = useState(false);

  const fetchReports = async ()=>{
    const res = await API.get(`/report/${member._id}`);
    setReports(res.data);
  };

  useEffect(()=>{
    fetchReports();
  }, []);

  return (
    <div className="member-detail">
      <button onClick={close} className="close-btn">Close</button>
      <h2>{member.name} ({member.relation})</h2>
      <button onClick={()=>setShowAddReport(!showAddReport)}>Add Report</button>
      {showAddReport && <AddReportForm memberId={member._id} refresh={fetchReports} close={()=>setShowAddReport(false)}/>}

      <div className="reports-list">
        {reports.map(rep=>(
          <div key={rep._id} className="report-card">
            <p><strong>Test:</strong> {rep.test}</p>
            <p><strong>Date:</strong> {new Date(rep.date).toLocaleDateString()}</p>
            <p><strong>Hospital:</strong> {rep.hospital}</p>
            <p><strong>Summary:</strong> {rep.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
