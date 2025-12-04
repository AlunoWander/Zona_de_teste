const mongoose = require("mongoose");

const ClienteSchema = new mongoose.Schema({
  nome: String,
  email: String,
  telefone: String,
  cep: String,
  endereco: String,
  cidade: String,
  estado: String,
});

module.exports = mongoose.model("Cliente", ClienteSchema);
