
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());


const authRoutes = require('./routes/authRoutes');
const alunoRoutes = require('./routes/alunoRoutes');

app.use('/', authRoutes);   
app.use('/alunos', alunoRoutes); 

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
