import { useState } from 'react';
import axios from 'axios';
// import '../styles/style.css';

export default function UploadReport(){
  const [file,setFile] = useState(null);
  const [title,setTitle] = useState('');
  const token = localStorage.getItem('token');

  const handleUpload = async(e)=>{
    e.preventDefault();
    if(!file) return alert('File select karo');
    const formData = new FormData();
    formData.append('file',file);
    formData.append('title',title);

    const res = await axios.post(`${process.env.REACT_APP_API_URL}/files/upload`, formData,{
      headers:{ Authorization: `Bearer ${token}` }
    });
    alert('File uploaded successfully');

    // Call Gemini API for summary
    await axios.post(`${process.env.REACT_APP_API_URL}/files/summarize/${res.data._id}`, {}, {
      headers:{ Authorization: `Bearer ${token}` }
    });
    alert('AI summary generated');
    window.location.href='/dashboard';
  }

  return(
    <div className="container">
      <h1>Upload Report</h1>
      <form onSubmit={handleUpload}>
        <input type="text" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
        <input type="file" onChange={e=>setFile(e.target.files[0])} required />
        <button type="submit">Upload & Generate AI Summary</button>
      </form>
    </div>
  );
}
