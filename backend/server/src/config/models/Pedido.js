const mongoose = require("mongoose");

const PedidoSchema = new mongoose.Schema({
  cliente: { type: mongoose.Schema.Types.ObjectId, ref: "Cliente" },
  produtos: Array,
  total: Number,
  status: { type: String, default: "Em preparação" }
});

module.exports = mongoose.model("Pedido", PedidoSchema);
