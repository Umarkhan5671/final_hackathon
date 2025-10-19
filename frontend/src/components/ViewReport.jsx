import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
// import '../styles/style.css';

export default function ViewReport(){
  const {id} = useParams();
  const [file,setFile] = useState({});
  const token = localStorage.getItem('token');

  useEffect(()=>{
    axios.get(`${process.env.REACT_APP_API_URL}/files/${id}`, { headers:{ Authorization:`Bearer ${token}` } })
    .then(res=>setFile(res.data))
    .catch(err=>console.log(err));
  },[id]);

  return(
    <div className="container">
      <h1>{file.title}</h1>
      {file.fileUrl && <a href={file.fileUrl} target="_blank">View File</a>}
      <h3>AI Summary (English)</h3>
      <p>{file.aiSummary}</p>
      <h3>AI Summary (Roman Urdu)</h3>
      <p>{file.aiSummaryUrdu}</p>
    </div>
  );
}
