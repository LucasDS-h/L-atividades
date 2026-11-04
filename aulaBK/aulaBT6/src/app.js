require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

const usuarioRoutes = require("./routes/usuario_routes.js");
const filmeRoutes = require("./routes/filme_routes.js")

app.use(cors())

app.use(express.json());

app.use("/usuario", usuarioRoutes);
app.use("/filme", filmeRoutes)

app.get('/', (req, res) => {
  res.json({ mensagem: 'API funcionando!' });
});


app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});