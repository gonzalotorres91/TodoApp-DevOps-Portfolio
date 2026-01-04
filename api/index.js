const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { v4: uuid } = require('uuid');
const app = express();
app.use(cors()); app.use(bodyParser.json());
let todos = [];
app.get('/todos',(req,res)=>res.json(todos));
app.post('/todos',(req,res)=>{
  const t = { id: uuid(), text: req.body.text || 'untitled', done:false };
  todos.push(t); res.status(201).json(t);
});
app.put('/todos/:id',(req,res)=>{
  const id = req.params.id; const idx = todos.findIndex(x=>x.id===id);
  if(idx===-1) return res.status(404).end();
  todos[idx] = {...todos[idx], ...req.body}; res.json(todos[idx]);
});
app.delete('/todos/:id',(req,res)=>{
  todos = todos.filter(x=>x.id!==req.params.id); res.status(204).end();
});
const PORT = process.env.PORT || 3001;
app.listen(PORT, ()=>console.log(`API listening ${PORT}`));
