import { useState } from 'react';
import axios from 'axios';
// import '../styles/style.css';

export default function AddVitals(){
  const [bp,setBP] = useState('');
  const [sugar,setSugar] = useState('');
  const [weight,setWeight] = useState('');
  const [notes,setNotes] = useState('');
  const [date,setDate] = useState('');
  const token = localStorage.getItem('token');

  const handleSubmit = async(e)=>{
    e.preventDefault();
    await axios.post(`${process.env.REACT_APP_API_URL}/vitals/add`, {bp,sugar,weight,notes,date}, {
      headers:{ Authorization:`Bearer ${token}` }
    });
    alert('Vitals added');
    window.location.href='/dashboard';
  }

  return(
    <div className="container">
      <h1>Add Vitals</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="BP" value={bp} onChange={e=>setBP(e.target.value)} required />
        <input type="number" placeholder="Sugar" value={sugar} onChange={e=>setSugar(e.target.value)} required />
        <input type="number" placeholder="Weight" value={weight} onChange={e=>setWeight(e.target.value)} required />
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} required />
        <textarea placeholder="Notes" value={notes} onChange={e=>setNotes(e.target.value)} />
        <button type="submit">Add Vitals</button>
      </form>
    </div>
  );
}
