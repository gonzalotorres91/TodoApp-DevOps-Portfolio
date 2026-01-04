import React, {useEffect,useState} from 'react';
export default function App(){
  const [todos,setTodos]=useState([]); const [text,setText]=useState('');
  const API = process.env.REACT_APP_API || 'http://localhost:3001';
  useEffect(()=>fetch(`${API}/todos`).then(r=>r.json()).then(setTodos),[]);
  const add=()=>fetch(`${API}/todos`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})}).then(r=>r.json()).then(t=>setTodos([...todos,t]));
  return (<div style={{padding:20}}><h2>TodoApp</h2><input value={text} onChange={e=>setText(e.target.value)}/><button onClick={add}>Add</button><ul>{todos.map(t=><li key={t.id}>{t.text}</li>)}</ul></div>);
}
